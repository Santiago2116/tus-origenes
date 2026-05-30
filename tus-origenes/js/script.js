/* ============================================================
   TUS ORÍGENES X EL MUNDO — script.js
   SPA navigation · particles · dropdowns · tabs · form
   ============================================================ */

'use strict';

/* ===== PARTICLES ===== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const COUNT = 40;
  const CONNECT_DIST = 120;
  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - .5) * .6;
    this.vy = (Math.random() - .5) * .6;
    this.r  = Math.random() * 2.5 + 1;
  }
  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;
  };

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, () => new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(112,146,72,.55)';
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(112,146,72,${.35 * (1 - dist / CONNECT_DIST)})`;
          ctx.lineWidth = .8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
}

/* ===== SPA NAVIGATION ===== */
function showSection(id, pushState) {
  const all = document.querySelectorAll('[data-section]');
  const target = document.getElementById('section-' + id);
  if (!target) return;

  all.forEach(el => {
    if (el.dataset.section === id && el.tagName !== 'A' && el.tagName !== 'BUTTON') {
      el.classList.add('active');
    } else if (el.tagName !== 'A' && el.tagName !== 'BUTTON') {
      el.classList.remove('active');
    }
  });

  if (pushState !== false) {
    history.pushState({ section: id }, '', '#' + id);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  if (window._closeMegaAll) window._closeMegaAll();
  initScrollReveal();
}

function getSectionFromHash() {
  const hash = window.location.hash.replace('#', '');
  const valid = ['inicio', 'genealogia', 'ciudadanias', 'visas', 'contacto'];
  return valid.includes(hash) ? hash : 'inicio';
}

/* ===== HEADER SCROLL ===== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ===== BURGER / MOBILE MENU ===== */
function initBurger() {
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });

  /* Mobile dropdown toggles */
  document.querySelectorAll('.nav__item--dropdown').forEach(item => {
    const link = item.querySelector('.nav__link');
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    });
  });
}

function closeMobileMenu() {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  if (nav)    nav.classList.remove('open');
  if (burger) { burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  document.querySelectorAll('.nav__item--dropdown').forEach(i => i.classList.remove('open'));
}

/* ===== CIUDADANÍAS TABS ===== */
function switchCiudadania(key) {
  document.querySelectorAll('#ciudadania-tabs .filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ciudadania === key);
  });
  document.querySelectorAll('[data-panel]').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.panel === key);
  });
}

function initCiudadanias() {
  document.querySelectorAll('#ciudadania-tabs .filter-tab').forEach(btn => {
    btn.addEventListener('click', () => switchCiudadania(btn.dataset.ciudadania));
  });
}

/* ===== VISA TABS ===== */
function switchVisa(key) {
  document.querySelectorAll('#visa-tabs .filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.visa === key);
  });
  document.querySelectorAll('[data-visa-panel]').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.visaPanel === key);
  });
}

function initVisas() {
  document.querySelectorAll('#visa-tabs .filter-tab').forEach(btn => {
    btn.addEventListener('click', () => switchVisa(btn.dataset.visa));
  });
}

/* ===== CONTACT FORM ===== */
function validateField(field) {
  const group = field.closest('.form-group');
  if (!group) return true;
  let ok = true;

  if (field.required && !field.value.trim()) {
    ok = false;
  } else if (field.type === 'email' && field.value.trim()) {
    ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
  }

  group.classList.toggle('has-error', !ok);
  return ok;
}

function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-group').classList.contains('has-error')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allOk = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!validateField(field)) allOk = false;
    });
    if (!allOk) return;

    if (success) {
      success.classList.add('visible');
      setTimeout(() => {
        success.classList.remove('visible');
        form.reset();
        form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
      }, 6000);
    }
  });
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item:not(.revealed)');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), i * 100);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: .1 });
  items.forEach(el => obs.observe(el));
}

/* ===== MEGA DROPDOWN (Adidas style) ===== */
function initMegaMenu() {
  const overlay = document.createElement('div');
  overlay.className = 'mega-overlay';
  document.body.appendChild(overlay);

  const dropdowns = document.querySelectorAll('.nav__item--dropdown');
  let activeMenu = null;

  function openMenu(item) {
    if (activeMenu && activeMenu !== item) closeMenu(activeMenu);
    item.classList.add('open');
    overlay.classList.add('active');
    activeMenu = item;
  }

  function closeMenu(item) {
    if (!item) return;
    item.classList.remove('open');
    overlay.classList.remove('active');
    activeMenu = null;
  }

  dropdowns.forEach(item => {
    /* Desktop: hover */
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 768) openMenu(item);
    });
    item.addEventListener('mouseleave', () => {
      if (window.innerWidth > 768) closeMenu(item);
    });

    /* Mobile: click toggle on nav__link */
    const link = item.querySelector('.nav__link');
    if (link) {
      link.addEventListener('click', e => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          e.stopPropagation();
          item.classList.contains('open') ? closeMenu(item) : openMenu(item);
        }
      });
    }
  });

  /* Overlay click closes */
  overlay.addEventListener('click', () => closeMenu(activeMenu));

  /* Mega-item or featured CTA click closes */
  document.addEventListener('click', e => {
    if (e.target.closest('.mega-item') || e.target.closest('.mega-featured .btn')) {
      closeMenu(activeMenu);
    }
  });

  /* Escape key closes */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu(activeMenu);
  });

  /* Expose for SPA navigation */
  window._closeMegaAll = () => closeMenu(activeMenu);
}

/* ===== EVENT DELEGATION (global [data-section] clicks) ===== */
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-section]');
  if (!target || target.tagName === 'SECTION') return;

  const section    = target.dataset.section;
  const ciudadania = target.dataset.ciudadania;
  const visa       = target.dataset.visa;

  if (!section) return;
  e.preventDefault();

  showSection(section);

  if (ciudadania) {
    /* slight delay so section renders before switching tab */
    setTimeout(() => switchCiudadania(ciudadania), 50);
  }
  if (visa) {
    setTimeout(() => switchVisa(visa), 50);
  }
});

/* ===== POPSTATE (browser back/forward) ===== */
window.addEventListener('popstate', (e) => {
  const id = (e.state && e.state.section) ? e.state.section : getSectionFromHash();
  showSection(id, false);
});

/* ===== SERVICE CARDS (inicio overview) ===== */
function initServiceCards() {
  document.querySelectorAll('.service-card[data-section]').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') showSection(card.dataset.section);
    });
  });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initHeaderScroll();
  initBurger();
  initMegaMenu();
  initCiudadanias();
  initVisas();
  initContactForm();
  initScrollReveal();
  initServiceCards();

  /* Show correct section on load */
  const initialSection = getSectionFromHash();
  showSection(initialSection, false);

  /* Push initial state */
  history.replaceState({ section: initialSection }, '', '#' + initialSection);
});
