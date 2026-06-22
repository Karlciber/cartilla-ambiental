/* ====================================================================
   three-scenes.js — Escenas 3D con Three.js (r128)
   1) Fondo decorativo animado en la pantalla de login (nubes/partículas)
   2) Mapa 3D interactivo de Girón con hitos turísticos navegables
   ==================================================================== */

const ThreeScenes = (() => {

  let loginAnimId = null;

  /* ---------------- ESCENA DE LOGIN (decorativa) ---------------- */
  function initLoginScene() {
    const container = document.getElementById("login-3d-container");
    if (!container || typeof THREE === "undefined") return;

    const width = window.innerWidth, height = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Partículas tipo "hojas/luces" flotantes (representan biodiversidad)
    const group = new THREE.Group();
    const colors = [0x4caf6b, 0xf5c542, 0x5aa9d6, 0x1f7a3f];
    for (let i = 0; i < 70; i++) {
      const geo = new THREE.SphereGeometry(0.05 + Math.random() * 0.08, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.7 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8);
      mesh.userData = { speed: 0.002 + Math.random() * 0.004, offset: Math.random() * Math.PI * 2 };
      group.add(mesh);
    }
    scene.add(group);

    function animate() {
      loginAnimId = requestAnimationFrame(animate);
      group.children.forEach(m => {
        m.position.y += Math.sin(Date.now() * 0.001 + m.userData.offset) * 0.003;
        m.rotation.y += m.userData.speed;
      });
      group.rotation.y += 0.0008;
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
  }

  function stopLoginScene() {
    if (loginAnimId) cancelAnimationFrame(loginAnimId);
  }

  /* ---------------- MAPA 3D DE GIRÓN ---------------- */
  let mapaState = null;

  function initMapaGiron(containerId) {
    const container = document.getElementById(containerId);
    if (!container || typeof THREE === "undefined") return;

    const width = container.clientWidth, height = container.clientHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xbfe3c4);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 9, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Luces
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    // "Terreno" tipo valle verde
    const groundGeo = new THREE.PlaneGeometry(28, 20, 20, 20);
    const groundMat = new THREE.MeshLambertMaterial({ color: 0x4caf6b, wireframe:false });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // "Río" - una franja azul curva simplificada
    const riverGeo = new THREE.PlaneGeometry(2.2, 20);
    const riverMat = new THREE.MeshLambertMaterial({ color: 0x5aa9d6 });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.rotation.x = -Math.PI / 2;
    river.position.set(-4, 0.01, 0);
    scene.add(river);

    // Hitos turísticos como conos/marcadores con etiquetas mediante sprites
    const lugares = CARTILLA_DATA.giron.lugaresTuristicos;
    const markers = [];
    const positions = [
      [2,0,-6],[5,0,-3],[7,0,1],[3,0,4],[6,0,6],
      [-1,0,-7],[0,0,-3],[1,0,2],[-2,0,6],[9,0,-6],[8,0,4],[-6,0,1]
    ];

    lugares.forEach((lugar, i) => {
      const pos = positions[i % positions.length];
      const markerGroup = new THREE.Group();

      const coneGeo = new THREE.ConeGeometry(0.35, 1.1, 12);
      const coneMat = new THREE.MeshLambertMaterial({ color: 0xf5c542 });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.y = 0.6;
      markerGroup.add(cone);

      const sphereGeo = new THREE.SphereGeometry(0.22, 12, 12);
      const sphereMat = new THREE.MeshLambertMaterial({ color: 0xd8453a });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.position.y = 1.3;
      markerGroup.add(sphere);

      markerGroup.position.set(pos[0], 0, pos[2]);
      markerGroup.userData = { lugar, baseY: 0 };
      scene.add(markerGroup);
      markers.push(markerGroup);
    });

    // Raycaster para click en marcadores
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    function onClick(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      const allMeshes = [];
      markers.forEach(g => g.children.forEach(c => { c.userData.parentGroup = g; allMeshes.push(c); }));

      const intersects = raycaster.intersectObjects(allMeshes);
      if (intersects.length > 0) {
        const group = intersects[0].object.userData.parentGroup;
        showLugarInfo(group.userData.lugar);
      }
    }
    renderer.domElement.addEventListener("click", onClick);

    // Controles simples de rotación con arrastre del mouse
    let isDragging = false, prevX = 0, prevY = 0, theta = 0.5, phi = 1.0, radius = 17;

    function updateCameraFromSpherical() {
      camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
      camera.position.y = radius * Math.cos(phi);
      camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(0, 0, 0);
    }
    updateCameraFromSpherical();

    renderer.domElement.addEventListener("mousedown", e => { isDragging = true; prevX = e.clientX; prevY = e.clientY; });
    window.addEventListener("mouseup", () => isDragging = false);
    renderer.domElement.addEventListener("mousemove", e => {
      if (!isDragging) return;
      const dx = e.clientX - prevX, dy = e.clientY - prevY;
      theta -= dx * 0.005;
      phi -= dy * 0.005;
      phi = Math.max(0.3, Math.min(1.4, phi));
      prevX = e.clientX; prevY = e.clientY;
      updateCameraFromSpherical();
    });

    renderer.domElement.addEventListener("wheel", e => {
      radius += e.deltaY * 0.01;
      radius = Math.max(8, Math.min(28, radius));
      updateCameraFromSpherical();
      e.preventDefault();
    }, { passive: false });

    // Touch support (móvil)
    renderer.domElement.addEventListener("touchstart", e => {
      if (e.touches.length === 1) { isDragging = true; prevX = e.touches[0].clientX; prevY = e.touches[0].clientY; }
    });
    renderer.domElement.addEventListener("touchend", () => isDragging = false);
    renderer.domElement.addEventListener("touchmove", e => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - prevX, dy = e.touches[0].clientY - prevY;
      theta -= dx * 0.006;
      phi -= dy * 0.006;
      phi = Math.max(0.3, Math.min(1.4, phi));
      prevX = e.touches[0].clientX; prevY = e.touches[0].clientY;
      updateCameraFromSpherical();
    }, { passive: true });

    let animId;
    function animate() {
      animId = requestAnimationFrame(animate);
      const t = Date.now() * 0.002;
      markers.forEach((g, i) => {
        g.children[1].position.y = 1.3 + Math.sin(t + i) * 0.08; // flotar la esfera roja
      });
      renderer.render(scene, camera);
    }
    animate();

    mapaState = { animId, renderer };

    function handleResize() {
      const w = container.clientWidth, h = container.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", handleResize);
  }

  function showLugarInfo(lugar) {
    const box = document.getElementById("mapa3d-info");
    if (!box) return;
    box.innerHTML = `<h4>${lugar.nombre}</h4><p>${lugar.desc}</p>`;
    box.style.display = "block";
  }

  function stopMapaGiron() {
    if (mapaState && mapaState.animId) cancelAnimationFrame(mapaState.animId);
  }

  return { initLoginScene, stopLoginScene, initMapaGiron, stopMapaGiron };
})();
