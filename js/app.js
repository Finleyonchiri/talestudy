// ─── TaleStudy Firebase & Shared Utilities ───

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCLN4tBTvhbzrN7zGd2_1nRfAI7sHaS9PA",
  authDomain: "up-stok.firebaseapp.com",
  databaseURL: "https://up-stok-default-rtdb.firebaseio.com",
  projectId: "up-stok",
  storageBucket: "up-stok.firebasestorage.app",
  messagingSenderId: "165541670405",
  appId: "1:165541670405:web:65c6680acb1f531b9f366c",
  measurementId: "G-6J1ZD1MXMQ"
};

// Initialize
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();

// ─── Active Nav Link ───
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path || (path === 'index.html' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ─── Hamburger ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// ─── Scroll Reveal ───
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── Toast ───
function showToast(msg, duration = 3200) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ─── Format Date ───
function formatDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ─── Generate Avatar Initial ───
function avatarInitial(name) {
  return (name || 'A').charAt(0).toUpperCase();
}

// ─── Sanitize HTML ───
function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
