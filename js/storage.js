/* ====================================================================
   storage.js — Persistencia local (localStorage) + autoguardado
   Estructura:
   vmec_users -> { username: { name, grado, pass, createdAt } }
   vmec_progress_<username> -> { xp, modules:{mod:{quizScore,quizDone,activities:{}}}, lastVisit }
   ==================================================================== */

const Storage = (() => {

  const USERS_KEY = "vmec_users";
  const SESSION_KEY = "vmec_session";
  let autosaveTimer = null;

  function _readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn("Storage read error", key, e);
      return fallback;
    }
  }

  function _writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn("Storage write error", key, e);
      return false;
    }
  }

  function getUsers() {
    return _readJSON(USERS_KEY, {});
  }

  function saveUsers(users) {
    return _writeJSON(USERS_KEY, users);
  }

  function getProgressKey(username) {
    return "vmec_progress_" + username;
  }

  function getProgress(username) {
    return _readJSON(getProgressKey(username), {
      xp: 0,
      modules: {},
      lastVisit: new Date().toISOString()
    });
  }

  function saveProgress(username, progress) {
    progress.lastVisit = new Date().toISOString();
    return _writeJSON(getProgressKey(username), progress);
  }

  function getSession() {
    return _readJSON(SESSION_KEY, null);
  }

  function setSession(username) {
    _writeJSON(SESSION_KEY, { username, since: new Date().toISOString() });
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  /* Autoguardado: programa un guardado con debounce para no saturar localStorage */
  function scheduleAutosave(username, progress, delayMs = 600) {
    if (autosaveTimer) clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      saveProgress(username, progress);
      App.showToast("✔ Progreso guardado automáticamente");
    }, delayMs);
  }

  return {
    getUsers, saveUsers,
    getProgress, saveProgress,
    getSession, setSession, clearSession,
    scheduleAutosave
  };
})();
