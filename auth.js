const AUTH_KEY = 'ish_users';
const CURRENT_USER_KEY = 'ish_current_user';

function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function register(login, password) {
  const users = getUsers();
  if (users.find(u => u.login === login)) {
    return { ok: false, message: "Bu login allaqachon band. Boshqa login tanlang." };
  }
  users.push({ login, password });
  saveUsers(users);
  return { ok: true };
}

function loginUser(login, password) {
  const users = getUsers();
  const user = users.find(u => u.login === login && u.password === password);
  if (!user) {
    return { ok: false, message: "Login yoki parol noto'g'ri." };
  }
  localStorage.setItem(CURRENT_USER_KEY, login);
  return { ok: true };
}

function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.location.href = 'index.html';
}

function getCurrentUser() {
  return localStorage.getItem(CURRENT_USER_KEY);
}

function requireAuth() {
  if (!getCurrentUser()) {
    window.location.href = 'index.html';
  }
}
