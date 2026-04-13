/* ============================================
   HUMEDAPP — LANDING PAGE
   main.js
   ============================================ */

'use strict';

/* -----------------------------------------------
   1. SCROLL REVEAL
   Observa .reveal y añade .visible al entrar
   en viewport.
----------------------------------------------- */
const initScrollReveal = () => {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // una sola vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
};


/* -----------------------------------------------
   2. HEADER SCROLL SHADOW
   Añade clase .scrolled al header al hacer scroll.
----------------------------------------------- */
const initHeaderScroll = () => {
  const header = document.querySelector('.header');
  if (!header) return;

  const toggle = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', toggle, { passive: true });
  toggle(); // estado inicial
};


/* -----------------------------------------------
   3. MOBILE MENU
   Burger button abre/cierra el menú móvil.
----------------------------------------------- */
const initMobileMenu = () => {
  const burger = document.querySelector('.nav__burger');
  const menu   = document.querySelector('.mobile-menu');
  if (!burger || !menu) return;

  const open  = () => {
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.contains('open');
    isOpen ? close() : open();
  });

  // Cierra al hacer clic en un enlace del menú
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });

  // Cierra con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
};


/* -----------------------------------------------
   4. SMOOTH SCROLL CON OFFSET DEL NAV
   Aplica a todos los anchor links internos.
----------------------------------------------- */
const initSmoothScroll = () => {
  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
    10
  ) || 72;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
};


/* -----------------------------------------------
   5. ACTIVE NAV LINK
   Resalta el link del nav según la sección visible.
----------------------------------------------- */
const initActiveNavLink = () => {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isActive);
          link.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
};


/* -----------------------------------------------
   6. NOTIFY FORM
   Validación + envío simulado del formulario
   de notificación de lanzamiento.
----------------------------------------------- */
const initNotifyForm = () => {
  const form      = document.getElementById('notify-form');
  const input     = document.getElementById('notify-email');
  const errorEl   = document.getElementById('notify-email-error');
  const successEl = document.getElementById('notify-success');
  if (!form || !input) return;

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const showError = (msg) => {
    errorEl.textContent = msg;
    errorEl.hidden = false;
    successEl.hidden = true;
    input.setAttribute('aria-invalid', 'true');
  };

  const showSuccess = () => {
    successEl.hidden = false;
    errorEl.hidden   = true;
    form.reset();
    input.setAttribute('aria-invalid', 'false');
  };

  const clearError = () => {
    errorEl.hidden = true;
    input.removeAttribute('aria-invalid');
  };

  input.addEventListener('input', clearError);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!email) {
      showError('Por favor ingresa tu correo electrónico.');
      input.focus();
      return;
    }

    if (!isValidEmail(email)) {
      showError('Ingresa un correo válido (ej: nombre@correo.com).');
      input.focus();
      return;
    }

    // Estado de carga
    const btn = form.querySelector('[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Guardando...';
    btn.disabled = true;

    // Simulación de llamada al backend
    // Reemplazar con fetch('/api/notify', { method:'POST', body: JSON.stringify({ email }) })
    await new Promise((resolve) => setTimeout(resolve, 1200));

    btn.textContent = originalText;
    btn.disabled = false;

    showSuccess();
  });
};


/* -----------------------------------------------
   7. FAQ ACCORDION
   Cierra los otros items al abrir uno nuevo.
----------------------------------------------- */
const initFaqAccordion = () => {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });
};


/* -----------------------------------------------
   8. BOOT
   Inicializa todo cuando el DOM está listo.
----------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHeaderScroll();
  initMobileMenu();
  initSmoothScroll();
  initActiveNavLink();
  initNotifyForm();
  initFaqAccordion();
});
