/* ====================================================================
   modules.js — Renderizado de cada módulo y componentes de talleres
   ==================================================================== */

const Modules = (() => {

  /* ---------- Helpers de progreso ---------- */
  function getModProgress(modKey) {
    const p = App.getProgress();
    if (!p.modules[modKey]) p.modules[modKey] = { quizScore: null, quizDone: false, activities: {}, visited: false };
    return p.modules[modKey];
  }

  function markVisited(modKey) {
    const mp = getModProgress(modKey);
    if (!mp.visited) {
      mp.visited = true;
      App.saveProgressDebounced();
    }
  }

  function saveActivityText(modKey, actId, value) {
    const mp = getModProgress(modKey);
    mp.activities[actId] = value;
    App.saveProgressDebounced();
  }

  /* ---------- Render genérico de Quiz ---------- */
  function renderQuiz(modKey, questions, containerEl) {
    const mp = getModProgress(modKey);
    const savedAnswers = mp.activities["quiz_answers"] || {};

    const wrap = document.createElement("div");
    wrap.className = "card";
    wrap.innerHTML = `<h3>📝 Taller de comprensión <span class="badge">${questions.length} preguntas</span></h3>`;

    questions.forEach((q, qi) => {
      const qDiv = document.createElement("div");
      qDiv.className = "quiz-q";
      qDiv.innerHTML = `<p class="q-text">${qi + 1}. ${q.pregunta}</p>`;
      q.opciones.forEach((op, oi) => {
        const optDiv = document.createElement("div");
        optDiv.className = "quiz-opt";
        if (savedAnswers[qi] === oi) optDiv.classList.add("selected");
        optDiv.textContent = op;
        optDiv.dataset.qi = qi;
        optDiv.dataset.oi = oi;
        optDiv.addEventListener("click", () => {
          qDiv.querySelectorAll(".quiz-opt").forEach(o => o.classList.remove("selected"));
          optDiv.classList.add("selected");
          savedAnswers[qi] = oi;
          mp.activities["quiz_answers"] = savedAnswers;
          App.saveProgressDebounced();
        });
        qDiv.appendChild(optDiv);
      });
      wrap.appendChild(qDiv);
    });

    const checkBtn = document.createElement("button");
    checkBtn.className = "btn-check";
    checkBtn.textContent = mp.quizDone ? "Revisar de nuevo" : "Calificar taller";
    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";

    checkBtn.addEventListener("click", () => {
      let correct = 0;
      questions.forEach((q, qi) => {
        const qDiv = wrap.querySelectorAll(".quiz-q")[qi];
        const opts = qDiv.querySelectorAll(".quiz-opt");
        opts.forEach((optDiv, oi) => {
          optDiv.classList.remove("correct", "incorrect");
          if (oi === q.correcta) optDiv.classList.add("correct");
          else if (savedAnswers[qi] === oi) optDiv.classList.add("incorrect");
        });
        if (savedAnswers[qi] === q.correcta) correct++;
      });
      const score = Math.round((correct / questions.length) * 100);
      feedback.textContent = `Obtuviste ${correct} de ${questions.length} correctas (${score}%).`;
      feedback.style.color = score >= 60 ? "#1f7a3f" : "#d8453a";

      const wasFirstTime = !mp.quizDone;
      mp.quizScore = score;
      mp.quizDone = true;
      if (wasFirstTime) {
        App.addXP(score >= 60 ? 30 : 10);
      }
      App.saveProgressDebounced();
      App.refreshHeaderAndProgress();
    });

    wrap.appendChild(checkBtn);
    wrap.appendChild(feedback);
    containerEl.appendChild(wrap);
  }

  /* ---------- Render de actividad de reflexión (texto libre con autoguardado) ---------- */
  function renderReflectionActivity(modKey, actId, titulo, preguntas, containerEl) {
    const mp = getModProgress(modKey);
    const wrap = document.createElement("div");
    wrap.className = "activity";
    wrap.innerHTML = `<h4>✍️ ${titulo}</h4>`;

    preguntas.forEach((preg, idx) => {
      const pid = actId + "_" + idx;
      const p = document.createElement("p");
      p.innerHTML = `<strong>${preg}</strong>`;
      const ta = document.createElement("textarea");
      ta.placeholder = "Escribe tu respuesta aquí...";
      ta.value = mp.activities[pid] || "";
      ta.addEventListener("input", () => saveActivityText(modKey, pid, ta.value));
      wrap.appendChild(p);
      wrap.appendChild(ta);
    });

    containerEl.appendChild(wrap);
  }

  /* ---------- Render de checklist (ej. mochila de emergencia) ---------- */
  function renderChecklist(modKey, actId, titulo, items, containerEl) {
    const mp = getModProgress(modKey);
    const saved = mp.activities[actId] || {};
    const wrap = document.createElement("div");
    wrap.className = "activity";
    wrap.innerHTML = `<h4>✅ ${titulo}</h4><p>Marca los elementos que ya tienes preparados:</p>`;

    items.forEach((item, idx) => {
      const id = actId + "_" + idx;
      const row = document.createElement("label");
      row.style.display = "block";
      row.style.marginBottom = "6px";
      row.innerHTML = `<input type="checkbox" ${saved[idx] ? "checked" : ""}> ${item}`;
      row.querySelector("input").addEventListener("change", e => {
        saved[idx] = e.target.checked;
        mp.activities[actId] = saved;
        App.saveProgressDebounced();
      });
      wrap.appendChild(row);
    });
    containerEl.appendChild(wrap);
  }

  /* ====================================================================
     RENDER DE CADA MÓDULO
     ==================================================================== */

  function renderInicio(container) {
    const user = Auth.getCurrentUser();
    const progress = App.getProgress();
    container.innerHTML = `
      <div class="module-header">
        <h1>¡Bienvenido(a), ${user.name}! 🐝</h1>
        <p>Explora los módulos de la cartilla ambiental "¡Venga Mano! Estudie Conmigo" del Colegio Luis Carlos Galán Sarmiento, San Juan de Girón.</p>
      </div>
      <div class="card tip">
        <p>El área de Ciencias Naturales y Educación Ambiental busca que tomes conciencia de la importancia de cuidar y preservar el medio ambiente, adquiriendo hábitos y aptitudes que contribuyan a una sociedad sostenible.</p>
      </div>
      <div class="lesson-nav-home" id="home-tiles"></div>
    `;

    const tilesDiv = container.querySelector("#home-tiles");
    Object.keys(CARTILLA_DATA.modulos).forEach(key => {
      const mod = CARTILLA_DATA.modulos[key];
      const mp = progress.modules[key];
      const quizDone = mp && mp.quizDone;
      const tile = document.createElement("div");
      tile.className = "module-tile";
      tile.innerHTML = `
        <div class="tile-icon">${mod.icon}</div>
        <div class="tile-title">${mod.titulo}</div>
        <div class="tile-progress">${quizDone ? "✔ Taller completado (" + mp.quizScore + "%)" : "Sin completar"}</div>
      `;
      tile.addEventListener("click", () => App.navigateTo(key));
      tilesDiv.appendChild(tile);
    });
  }

  function renderGiron(container) {
    const d = CARTILLA_DATA.giron;
    markVisited("giron");
    container.innerHTML = `
      <div class="module-header">
        <h1>🏛️ Módulo I: Girón</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card">
        <h3>Reseña histórica</h3>
        <div class="timeline">
          <div class="timeline-item">
            <h4>Fundación — ${d.historia.fundacion}</h4>
            <p>${d.historia.texto}</p>
          </div>
          <div class="timeline-item">
            <h4>Consolidación colonial</h4>
            <p>${d.historia.postfundacion}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Los Guanes: primeros habitantes</h3>
        <p>${d.guanes}</p>
        <h4>Vocabulario de la cultura Guane</h4>
        <table class="styled">
          <tr><th>Palabra</th><th>Significado</th></tr>
          ${d.vocabularioGuane.map(v => `<tr><td>${v.palabra}</td><td>${v.significado}</td></tr>`).join("")}
        </table>
      </div>

      <div class="card">
        <h3>Lugares turísticos</h3>
        <p>Haz clic en "Mapa 3D de Girón" en el menú para explorarlos en un entorno interactivo. Aquí tienes la lista completa:</p>
        <div class="grid-2">
          ${d.lugaresTuristicos.map(l => `<div class="legend-card"><span class="legend-emoji">📍</span><div><strong>${l.nombre}</strong><p style="margin:4px 0 0;font-size:.88rem;">${l.desc}</p></div></div>`).join("")}
        </div>
      </div>

      <div class="card">
        <h3>Gastronomía típica</h3>
        ${d.comidaTipica.map(c => `<p><strong>${c.nombre}:</strong> ${c.desc}</p>`).join("")}
      </div>

      <div class="card">
        <h3>Leyendas de Girón</h3>
        ${d.leyendas.map(l => `<p><strong>${l.titulo}:</strong> ${l.texto}</p>`).join("")}
      </div>

      <div class="card">
        <h3>El Río de Oro</h3>
        <p>${d.rioDeOro}</p>
      </div>

      <div class="card">
        <h3>Fauna típica</h3>
        <div class="grid-2">
          ${d.fauna.map(f => `<div class="legend-card"><span class="legend-emoji">🐦</span><div><strong>${f.nombre}</strong><p style="margin:4px 0 0;font-size:.88rem;">${f.desc}</p></div></div>`).join("")}
        </div>
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    renderReflectionActivity("giron", "reflexion_lugar", "Actividad: tu lugar favorito",
      ["¿Cuál de los lugares turísticos de Girón te gustaría visitar y por qué?"], zone);
    renderQuiz("giron", d.quiz, zone);
  }

  function renderAmbiental(container) {
    const d = CARTILLA_DATA.ambiental;
    markVisited("ambiental");
    container.innerHTML = `
      <div class="module-header">
        <h1>🌱 Módulo II: Proyecto Ambiental</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card alert">
        <h3>Carta del año 2070 (reflexión)</h3>
        <p>${d.cartaDel2070}</p>
      </div>

      <div class="card">
        <h3>Los páramos: grandes reguladores hídricos</h3>
        <p>${d.paramos.texto}</p>
        <p><strong>Amenazas:</strong> ${d.paramos.amenazas}</p>
        <div class="card tip" style="margin-top:10px;"><p><strong>Dato clave:</strong> ${d.paramos.datoClave}</p></div>
      </div>

      <div class="card">
        <h3>Huella hídrica</h3>
        <p>${d.huellaHidrica.texto}</p>
        <ul>${d.huellaHidrica.datos.map(x => `<li>${x}</li>`).join("")}</ul>
      </div>

      <div class="card">
        <h3>Comparendo Ambiental Escolar</h3>
        <p>Sistema institucional para fomentar el cuidado del entorno escolar:</p>
        <table class="styled">
          <tr><th>Conducta</th><th>Medida correctiva</th></tr>
          ${d.comparendoAmbiental.map(c => `<tr><td>${c.falta}</td><td>${c.sancion}</td></tr>`).join("")}
        </table>
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    renderReflectionActivity("ambiental", "paramo_santurban",
      "Taller: páramo de Santurbán",
      [
        "Realiza una breve consulta sobre la problemática del páramo de Santurbán.",
        "Propón alternativas de solución desde el punto de vista de un gobernante.",
        "Propón alternativas de solución desde el punto de vista de un consumidor.",
        "Propón alternativas de solución desde el punto de vista de un empresario."
      ], zone);
    renderQuiz("ambiental", d.quiz, zone);
  }

  function renderRiesgos(container) {
    const d = CARTILLA_DATA.riesgos;
    markVisited("riesgos");
    container.innerHTML = `
      <div class="module-header">
        <h1>⚠️ Módulo III: Prevención de Riesgos Físicos</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card">
        <h3>Conozcamos al Aedes aegypti</h3>
        <p>${d.aedes.descripcion}</p>
        <h4>Ciclo de vida</h4>
        <div class="timeline">
          ${d.aedes.ciclo.map((c,i) => `<div class="timeline-item"><h4>Etapa ${i+1}</h4><p>${c}</p></div>`).join("")}
        </div>
        <p><strong>Criaderos comunes:</strong> ${d.aedes.criaderos}</p>
      </div>

      <div class="card tip">
        <h3>¿Cómo prevenir el dengue?</h3>
        <ul>${d.aedes.prevencion.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>

      <div class="card alert">
        <h3>Síntomas del dengue</h3>
        <ul>${d.aedes.sintomas.map(s => `<li>${s}</li>`).join("")}</ul>
        <h4>¿Qué hacer si presentas síntomas?</h4>
        <ol>${d.aedes.tratamiento.map(t => `<li>${t}</li>`).join("")}</ol>
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    renderChecklist("riesgos", "mochila_emergencia", "Mi mochila de emergencia", d.mochilaEmergencia, zone);
    renderQuiz("riesgos", d.quiz, zone);
  }

  function renderVial(container) {
    const d = CARTILLA_DATA.vial;
    markVisited("vial");
    container.innerHTML = `
      <div class="module-header">
        <h1>🚦 Módulo IV: Seguridad Vial</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card alert">
        <h3>Riesgo: colgarse de un vehículo</h3>
        <p>${d.riesgoColgarse}</p>
      </div>

      <div class="card">
        <h3>Tipos de señales de tránsito</h3>
        <table class="styled">
          <tr><th>Tipo</th><th>Color</th><th>Función</th></tr>
          ${d.senalesTransito.map(s => `<tr><td>${s.tipo}</td><td>${s.color}</td><td>${s.funcion}</td></tr>`).join("")}
        </table>
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    renderReflectionActivity("vial", "reflexion_vial", "Taller de reflexión vial", d.preguntasReflexion, zone);
    renderQuiz("vial", d.quiz, zone);
  }

  function renderSaludable(container) {
    const d = CARTILLA_DATA.saludable;
    markVisited("saludable");
    container.innerHTML = `
      <div class="module-header">
        <h1>🥗 Módulo V: Estilos de Vida Saludables</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card">
        <h3>Tipos de violencia</h3>
        <div class="grid-2">
          ${d.tiposViolencia.map(t => `<div class="legend-card"><span class="legend-emoji">⚖️</span><div><strong>${t.tipo}</strong><p style="margin:4px 0 0;font-size:.85rem;">${t.desc}</p></div></div>`).join("")}
        </div>
      </div>

      <div class="card tip">
        <h3>El Violentómetro</h3>
        <p><strong>Creado por:</strong> ${d.violentometro.creador}</p>
        <p>${d.violentometro.descripcion}</p>
        <h4>Fases del ciclo de violencia</h4>
        <div class="timeline">
          ${d.violentometro.fases.map((f,i) => `<div class="timeline-item"><h4>${i+1}. ${f}</h4></div>`).join("")}
        </div>
      </div>

      <div class="card">
        <h3>Dilemas para reflexionar</h3>
        ${d.dilemas.map(dl => `<p><strong>${dl.nombre}:</strong> ${dl.texto}</p>`).join("")}
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    d.dilemas.forEach((dl, i) => {
      renderReflectionActivity("saludable", "dilema_" + i, dl.nombre, [dl.pregunta], zone);
    });
    renderQuiz("saludable", d.quiz, zone);
  }

  function renderEmprendimiento(container) {
    const d = CARTILLA_DATA.emprendimiento;
    markVisited("emprendimiento");
    container.innerHTML = `
      <div class="module-header">
        <h1>💡 Módulo VI: Proyecto de Emprendimiento</h1>
        <p>${d.intro}</p>
      </div>

      <div class="card">
        <h3>Objetivos de la Ley 1014 de 2006</h3>
        <ul>${d.objetivosLey.map(o => `<li>${o}</li>`).join("")}</ul>
      </div>

      <div class="card">
        <h3>Feria Empresarial</h3>
        <p>${d.feriaEmpresarial}</p>
        <h4>Proyectos destacados</h4>
        <div class="grid-2">
          ${d.proyectosDestacados.map(p => `<div class="legend-card"><span class="legend-emoji">🛍️</span><div>${p}</div></div>`).join("")}
        </div>
      </div>

      <div class="card tip">
        <h3>Ideas de emprendimiento escolar</h3>
        <ul>${d.ideasEmprendimientoEscolar.map(i => `<li>${i}</li>`).join("")}</ul>
      </div>

      <div id="activity-zone"></div>
    `;

    const zone = container.querySelector("#activity-zone");
    renderReflectionActivity("emprendimiento", "mi_emprendimiento",
      "Taller: mi propio emprendimiento",
      ["Cuéntanos si tienes algún emprendimiento dentro o fuera de la institución, o qué emprendimiento te gustaría hacer.",
       "¿Cómo emprenderías tu propio negocio? Describe la idea, el producto y a quién se lo venderías."], zone);
    renderQuiz("emprendimiento", d.quiz, zone);
  }

  function renderMapa3D(container) {
    container.innerHTML = `
      <div class="module-header">
        <h1>🌍 Mapa 3D Interactivo de Girón</h1>
        <p>Arrastra para rotar, usa la rueda del mouse (o pellizca en móvil) para acercar, y haz clic en los marcadores para ver información de cada lugar turístico.</p>
      </div>
      <div class="viz-3d-box" id="mapa3d-canvas" style="height:460px;">
        <div class="viz-3d-controls">🖱️ Arrastra para rotar · Rueda para zoom · Clic en marcador</div>
      </div>
      <div class="card" id="mapa3d-info" style="display:none;"></div>
    `;
    setTimeout(() => ThreeScenes.initMapaGiron("mapa3d-canvas"), 50);
  }

  function renderProgreso(container) {
    const progress = App.getProgress();
    const modKeys = Object.keys(CARTILLA_DATA.modulos);
    const completedCount = modKeys.filter(k => progress.modules[k] && progress.modules[k].quizDone).length;
    const avgScore = (() => {
      const scores = modKeys.map(k => progress.modules[k] && progress.modules[k].quizScore).filter(s => s !== null && s !== undefined);
      if (!scores.length) return 0;
      return Math.round(scores.reduce((a,b)=>a+b,0) / scores.length);
    })();

    container.innerHTML = `
      <div class="module-header">
        <h1>📊 Mi Progreso</h1>
        <p>Resumen de tu avance en la plataforma "¡Venga Mano! Estudie Conmigo".</p>
      </div>
      <div class="progress-summary">
        <div class="stat-box"><div class="num">${progress.xp}</div><div class="lab">Puntos de experiencia</div></div>
        <div class="stat-box"><div class="num">${completedCount}/${modKeys.length}</div><div class="lab">Módulos completados</div></div>
        <div class="stat-box"><div class="num">${avgScore}%</div><div class="lab">Promedio talleres</div></div>
      </div>
      <div class="card">
        <h3>Detalle por módulo</h3>
        <div class="module-list-progress" id="mod-progress-list"></div>
      </div>
    `;

    const list = container.querySelector("#mod-progress-list");
    modKeys.forEach(k => {
      const mod = CARTILLA_DATA.modulos[k];
      const mp = progress.modules[k];
      const score = mp && mp.quizDone ? mp.quizScore : 0;
      const row = document.createElement("div");
      row.className = "mod-row";
      row.innerHTML = `
        <span class="name">${mod.icon} ${mod.titulo}</span>
        <div class="progressbar-track"><div class="progressbar-fill" style="width:${score}%;"></div></div>
        <span style="font-size:.8rem;color:#555;width:60px;text-align:right;">${mp && mp.quizDone ? score + "%" : "—"}</span>
      `;
      list.appendChild(row);
    });
  }

  return {
    renderInicio, renderGiron, renderAmbiental, renderRiesgos,
    renderVial, renderSaludable, renderEmprendimiento,
    renderMapa3D, renderProgreso
  };
})();
