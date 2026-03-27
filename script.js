/* ================================================
   KIRUBAKARAN M — PORTFOLIO JAVASCRIPT
   ================================================ */

// ---- NAVBAR: scroll effect ----
const navbar  = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- SMOOTH SCROLL (for older browser fallback) ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- SCROLL REVEAL ----
// Add 'reveal' class to elements we want to animate
const revealSelectors = [
  '.about-left',
  '.about-right',
  '.skill-block',
  '.project-card',
  '.timeline-item',
  '.ec-card',
  '.contact-card',
  '.stat-card',
];

revealSelectors.forEach(sel => {
  document.querySelectorAll(sel).forEach(el => {
    el.classList.add('reveal');
  });
});

// IntersectionObserver for reveal effect
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay for grid children
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
});

// Add stagger delays for grid elements
function addStaggerDelay(selector) {
  const els = document.querySelectorAll(selector);
  els.forEach((el, i) => {
    el.dataset.delay = i * 100;
  });
}

addStaggerDelay('.skill-block');
addStaggerDelay('.project-card');
addStaggerDelay('.stat-card');
addStaggerDelay('.ec-card');
addStaggerDelay('.contact-card');

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ---- ACTIVE NAV LINK on scroll ----
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${id}`) {
          a.style.color = 'var(--amber)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

// ---- RESUME DOWNLOAD FALLBACK ----
// If the resume PDF doesn't exist yet, show a friendly message
document.querySelectorAll('[download]').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    // Check if it's a placeholder — if file loads fine, nothing happens
    // This is just a friendly UX touch
    console.log(`Downloading: ${href}`);
  });
});

// ---- CONSOLE EASTER EGG ----
console.log('%c KIRUBAKARAN.M ', 'background: #f5a623; color: #0a0a0a; font-size: 18px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
console.log('%c B.E. Mechanical Engineering · CEG Chennai · 2027', 'color: #7a7370; font-size: 12px;');
console.log('%c kirubakarankiruba2808@gmail.com | +91 73392 51689', 'color: #f5a623; font-size: 11px;');
