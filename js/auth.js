/* ====================================================================
   auth.js — Login, registro e invitado
   Nota: contraseñas en texto plano en localStorage. Esto es adecuado
   solo para un entorno educativo cerrado, NO para producción real.
   ==================================================================== */

const Auth = (() => {

  let currentUser = null; // { username, name, grado, guest:boolean }

  function init() {
    // tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".login-form").forEach(f => f.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("form-" + btn.dataset.tab).classList.add("active");
      });
    });

    document.getElementById("form-entrar").addEventListener("submit", e => {
      e.preventDefault();
      handleLogin();
    });

    document.getElementById("form-registrar").addEventListener("submit", e => {
      e.preventDefault();
      handleRegister();
    });

    document.getElementById("btn-invitado").addEventListener("click", () => {
      currentUser = { username: "invitado_" + Date.now(), name: "Invitado", grado: "-", guest: true };
      App.startApp(currentUser);
    });

    document.getElementById("btn-logout").addEventListener("click", () => {
      logout();
    });

    // Sesión previa
    const session = Storage.getSession();
    if (session && session.username) {
      const users = Storage.getUsers();
      const u = users[session.username];
      if (u) {
        currentUser = { username: session.username, name: u.name, grado: u.grado, guest: false };
        App.startApp(currentUser);
      }
    }
  }

  function handleRegister() {
    const name = document.getElementById("reg-name").value.trim();
    const grado = document.getElementById("reg-grado").value;
    const username = document.getElementById("reg-user").value.trim().toLowerCase();
    const pass = document.getElementById("reg-pass").value;
    const msg = document.getElementById("reg-msg");

    if (!name || !grado || !username || !pass) {
      msg.textContent = "Por favor completa todos los campos.";
      return;
    }

    const users = Storage.getUsers();
    if (users[username]) {
      msg.textContent = "Ese nombre de usuario ya existe. Elige otro.";
      return;
    }

    users[username] = { name, grado, pass, createdAt: new Date().toISOString() };
    Storage.saveUsers(users);
    Storage.saveProgress(username, { xp: 0, modules: {}, lastVisit: new Date().toISOString() });
    Storage.setSession(username);

    msg.style.color = "green";
    msg.textContent = "¡Cuenta creada! Ingresando...";
    currentUser = { username, name, grado, guest: false };
    setTimeout(() => App.startApp(currentUser), 500);
  }

  function handleLogin() {
    const username = document.getElementById("login-user").value.trim().toLowerCase();
    const pass = document.getElementById("login-pass").value;
    const msg = document.getElementById("login-msg");

    const users = Storage.getUsers();
    const u = users[username];

    if (!u || u.pass !== pass) {
      msg.textContent = "Usuario o contraseña incorrectos.";
      return;
    }

    Storage.setSession(username);
    currentUser = { username, name: u.name, grado: u.grado, guest: false };
    msg.style.color = "green";
    msg.textContent = "¡Bienvenido de nuevo!";
    setTimeout(() => App.startApp(currentUser), 300);
  }

  function logout() {
    Storage.clearSession();
    currentUser = null;
    location.reload();
  }

  function getCurrentUser() {
    return currentUser;
  }

  return { init, getCurrentUser, logout };
})();
