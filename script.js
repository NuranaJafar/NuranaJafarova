/* =============================================
   THEME
   ============================================= */
const themes = ['midnight', 'cyber'];

function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
}

document.getElementById('themeToggle').addEventListener('click', function () {
  var cur = document.documentElement.getAttribute('data-theme');
  var idx = themes.indexOf(cur);
  var next = themes[(idx + 1) % themes.length];
  setTheme(next);
});

document.querySelectorAll('[data-theme]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    setTheme(btn.getAttribute('data-theme'));
  });
});

/* =============================================
   MOBILE MENU
   ============================================= */
var mobileNav = document.getElementById('mobileNav');
var mobileBtn = document.getElementById('mobileMenuBtn');
mobileBtn.addEventListener('click', function () {
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    mobileNav.classList.remove('open');
  });
});

/* =============================================
   HEADER SCROLL
   ============================================= */
var header = document.getElementById('siteHeader');
window.addEventListener('scroll', function () {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

/* =============================================
   REVEAL ON SCROLL
   ============================================= */
var revealEls = document.querySelectorAll('.reveal');
var revealIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry, i) {
    if (entry.isIntersecting) {
      setTimeout(function () {
        entry.target.classList.add('in');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(function (el) {
  revealIO.observe(el);
});



/* =============================================
   SMOOTH ANCHOR
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =============================================
   INIT
   ============================================= */
var savedTheme = localStorage.getItem('theme') || 'midnight';
setTheme(savedTheme);
document.getElementById('year').textContent = new Date().getFullYear();