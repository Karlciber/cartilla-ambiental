/* ====================================================================
   app.js — Orquestador principal de la plataforma
   ==================================================================== */

const App = (() => {

  let currentUser = null;
  let progress = null;
  let currentModule = "inicio";

  function init() {
    Auth.init();
    ThreeScenes.initLoginScene();

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.module));
    });
  }

  function startApp(user) {
    currentUser = user;
    progress = Storage.getProgress(user.username);

    ThreeScenes.stopLoginScene();
    document.getElementById("login-screen").classList.remove("active");
    document.getElementById("app-screen").classList.add("active");

    document.getElementById("user-pill").textContent = user.guest ? "Invitado (sin guardado)" : `${user.name} · ${user.grado}`;
    refreshHeaderAndProgress();
    navigateTo("inicio");
  }

  function navigateTo(modKey) {
    // Detener escena 3D del mapa si estábamos ahí y nos vamos a otro módulo
    if (currentModule === "mapa3d" && modKey !== "mapa3d") {
      ThreeScenes.stopMapaGiron();
    }

    currentModule = modKey;
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.module === modKey));

    const content = document.getElementById("content");
    content.scrollTop = 0;
    window.scrollTo(0, 0);

    switch (modKey) {
      case "inicio": Modules.renderInicio(content); break;
      case "giron": Modules.renderGiron(content); break;
      case "ambiental": Modules.renderAmbiental(content); break;
      case "riesgos": Modules.renderRiesgos(content); break;
      case "vial": Modules.renderVial(content); break;
      case "saludable": Modules.renderSaludable(content); break;
      case "emprendimiento": Modules.renderEmprendimiento(content); break;
      case "mapa3d": Modules.renderMapa3D(content); break;
      case "progreso": Modules.renderProgreso(content); break;
      default: Modules.renderInicio(content);
    }
  }

  function getProgress() {
    return progress;
  }

  function addXP(amount) {
    progress.xp += amount;
    showToast(`+${amount} puntos de experiencia 🎉`);
  }

  function saveProgressDebounced() {
    if (currentUser.guest) return; // invitados no persisten
    Storage.scheduleAutosave(currentUser.username, progress);
  }

  function refreshHeaderAndProgress() {
    document.getElementById("xp-count").textContent = progress.xp;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    startApp, navigateTo, getProgress, addXP,
    saveProgressDebounced, refreshHeaderAndProgress, showToast
  };
})();
