/* COPLA - JavaScript compartido
   Etapa 1: menú móvil, enlace activo, año automático y animaciones suaves. */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  // Menú móvil accesible.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('menu');
  if (toggle && nav) {
    const cerrar = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    };
    toggle.addEventListener('click', () => {
      const abierto = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(abierto));
      toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrar));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { cerrar(); toggle.focus(); }
    });
  }

  // Marca la página actual en el menú.
  const pagina = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.site-nav a').forEach((enlace) => {
    const destino = (enlace.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (destino === pagina) enlace.setAttribute('aria-current', 'page');
  });

  // Año automático en el pie.
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Animación de aparición cuando el elemento entra en pantalla.
  const elementos = document.querySelectorAll('.reveal:not(.visible)');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!elementos.length || reducirMovimiento || !('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach((el) => observador.observe(el));
})();
