/* =========================================================
   Essenza Clínica Estética — interações da Landing Page
   Sem dependências · carregado com defer
   ========================================================= */
(() => {
  'use strict';

  /* ------------------------------------------------------
     CONFIGURAÇÃO — edite aqui os dados da clínica
     ------------------------------------------------------ */
  const CONFIG = {
    // DDI + DDD + número, somente dígitos
    whatsappNumber: '5511999999999',
    // Mensagem padrão (usada quando o botão não tem data-wa-msg)
    defaultMessage: 'Olá! Vim pelo site da Essenza Clínica Estética e gostaria de informações para agendar uma avaliação.',
    // Endereço usado no mapa e no link "Abrir no Google Maps"
    mapQuery: 'Av. Ibirapuera, 2000 - Moema, São Paulo - SP'
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  /* 1. Links do WhatsApp com mensagem pré-preenchida + rastreio */
  const waUrl = (msg) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg || CONFIG.defaultMessage)}`;

  document.querySelectorAll('[data-wa]').forEach((link) => {
    link.href = waUrl(link.dataset.waMsg);
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', () => {
      // Compatível com Google Tag Manager / GA4 (evento de conversão)
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'whatsapp_click', cta_location: link.dataset.waLocation || 'nao_informado' });
    });
  });

  /* 2. Header com borda ao rolar */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 3. Menu mobile */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* 4. Animação de entrada ao rolar */
  const revealEls = document.querySelectorAll('.reveal');
  if (hasIO && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 5. Barra fixa do WhatsApp no celular: aparece após passar o CTA do hero */
  const bar = document.querySelector('.wa-bar');
  const heroCta = document.querySelector('.hero__actions');
  if (bar && heroCta && hasIO) {
    new IntersectionObserver(([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      bar.classList.toggle('is-visible', passed);
    }).observe(heroCta);
  } else if (bar) {
    bar.classList.add('is-visible');
  }

  /* 6. FAQ: acordeão com animação suave (um item aberto por vez) */
  const faqItems = [...document.querySelectorAll('.faq__item')];
  const animateFaq = (item, opening) => {
    const answer = item.querySelector('.faq__answer');
    if (item.dataset.animating) return;
    if (reduceMotion || !answer.animate) { item.open = opening; return; }

    item.dataset.animating = 'true';
    if (opening) item.open = true;
    const full = `${answer.scrollHeight}px`;
    const frames = opening
      ? [{ height: '0px', opacity: 0 }, { height: full, opacity: 1 }]
      : [{ height: full, opacity: 1 }, { height: '0px', opacity: 0 }];
    const anim = answer.animate(frames, {
      duration: opening ? 320 : 220,
      easing: 'cubic-bezier(.2,.7,.2,1)',
      fill: opening ? 'none' : 'forwards'
    });
    anim.onfinish = () => {
      if (!opening) { item.open = false; anim.cancel(); }
      delete item.dataset.animating;
    };
  };
  faqItems.forEach((item) => {
    item.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      const opening = !item.open;
      if (opening) faqItems.forEach((other) => { if (other !== item && other.open) animateFaq(other, false); });
      animateFaq(item, opening);
    });
  });

  /* 7. Mapa sob demanda (não pesa no carregamento inicial) */
  const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
  document.querySelectorAll('[data-maps-link]').forEach((a) => { a.href = mapsSearch; });

  const mapBtn = document.querySelector('[data-map-load]');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      const wrap = mapBtn.closest('.map');
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
      iframe.title = 'Mapa de localização da Essenza Clínica Estética';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      wrap.replaceChildren(iframe);
    });
  }

  /* 8. Ano atual no rodapé */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
