const ADMIN = { 
    email: "admin@blush.com", password: "admin123"
 };
const load = (k, d = []) => {
     try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; }
     };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function need(role) {
  const s = load("bb_session", null);
  if (!s || s.role !== role) location.replace("login.html");
  return s || {};
}
function logout() { localStorage.removeItem("bb_session"); location.href = "login.html"; }