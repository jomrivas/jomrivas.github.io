/* =============================================
   JOMRIVAS.COM — Main JS
   ============================================= */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Scroll Progress ─────────────────────────
  const progressBar = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  // ── Nav scroll state ────────────────────────
  const navHeader = document.getElementById('navHeader');
  function updateNav() {
    if (window.scrollY > 50) {
      navHeader.classList.add('scrolled');
    } else {
      navHeader.classList.remove('scrolled');
    }
  }

  // ── Custom cursor ───────────────────────────
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  let mouseX = -100, mouseY = -100;

  if (!reduceMotion) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
      setTimeout(() => {
        cursorTrail.style.left = mouseX + 'px';
        cursorTrail.style.top  = mouseY + 'px';
      }, 80);
    });

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(2)';
        cursorTrail.style.transform = 'translate(-50%,-50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        cursorTrail.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

  // ── Mobile menu ─────────────────────────────
  const burger     = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  function toggleMenu(state) {
    menuOpen = state !== undefined ? state : !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    burger.setAttribute('aria-expanded', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    // Animate burger
    const spans = burger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  }

  burger.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // ── Reveal on scroll ────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        siblings.forEach((el, idx) => {
          setTimeout(() => el.classList.add('visible'), idx * 90);
        });
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // ── Filtros de proyectos ────────────────────
  // Mejora progresiva: sin JS la barra sigue oculta y se ven todas las tarjetas.
  const filterBar = document.getElementById('projectFilters');
  if (filterBar) {
    const cards = Array.from(document.querySelectorAll('.projects-grid .project-card'));
    const buttons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const countEl = document.getElementById('projectCount');
    const active = { category: 'all', status: 'all' };

    const matches = (card, key, value) => {
      if (value === 'all') return true;
      const raw = key === 'category' ? card.dataset.category : card.dataset.status;
      return (raw || '').split(/\s+/).includes(value);
    };

    // Oculta las opciones que hoy no tienen ningún proyecto (p. ej. "En desarrollo").
    buttons.forEach(btn => {
      if (btn.dataset.value !== 'all' &&
          !cards.some(card => matches(card, btn.dataset.filter, btn.dataset.value))) {
        btn.hidden = true;
      }
    });

    const applyFilters = () => {
      let shown = 0;
      cards.forEach(card => {
        const visible = matches(card, 'category', active.category) &&
                        matches(card, 'status', active.status);
        card.hidden = !visible;
        if (visible) {
          shown++;
          card.classList.add('visible'); // evita tarjetas invisibles por el reveal
        }
      });
      countEl.textContent = shown === 0
        ? 'No hay proyectos con esa combinación de filtros'
        : `Mostrando ${shown} ${shown === 1 ? 'proyecto' : 'proyectos'}`;
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.filter;
        active[key] = btn.dataset.value;
        buttons
          .filter(b => b.dataset.filter === key)
          .forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        applyFilters();
      });
    });

    filterBar.hidden = false;
    applyFilters();
  }

  // ── Count-up numbers ────────────────────────
  function animateCountUp(el, target, duration) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        animateCountUp(el, target, 1500);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  // El HTML ya trae la cifra real (sin JS / reduced-motion se queda así)
  if (!reduceMotion) {
    document.querySelectorAll('.stat-num[data-count]').forEach(el => {
      el.textContent = '0';
      statsObserver.observe(el);
    });
  }

  // ── Skill bars ──────────────────────────────
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach((fill, i) => {
          const width = fill.dataset.width;
          setTimeout(() => {
            fill.style.width = width + '%';
          }, i * 150);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.bento-cell').forEach(cell => skillObserver.observe(cell));

  // ── Active nav link highlight ────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--white)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // ── Footer year ─────────────────────────────
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Smooth anchor clicks ─────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Scroll listener (throttled) ─────────────
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        updateNav();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // ── Init ────────────────────────────────────
  updateNav();
  updateScrollProgress();

})();
