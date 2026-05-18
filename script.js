/* =================================================================
   CANELLA PIE BAKERY — interactions
   ================================================================= */

(() => {
  'use strict';

  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- nav: scroll state + progress + active link ---------- */
  const nav        = $('#nav');
  const progress   = $('#nav-progress');
  const navLinks   = $$('.nav-links a');
  const sections   = navLinks
    .map(a => $(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.dataset.state = y > 60 ? 'scrolled' : 'top';
    if (progress) progress.style.width = max > 0 ? (y / max * 100) + '%' : '0%';

    let activeIdx = 0;
    sections.forEach((sec, i) => {
      if (sec.getBoundingClientRect().top - 120 <= 0) activeIdx = i;
    });
    navLinks.forEach((a, i) => a.classList.toggle('is-active', i === activeIdx));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const toggle  = $('#menu-toggle');
  const linksEl = $('#nav-links');
  if (toggle && linksEl) {
    toggle.addEventListener('click', () => {
      const open = linksEl.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    linksEl.addEventListener('click', e => {
      if (e.target.tagName === 'A') {
        linksEl.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- live open/closed status ----------
     Hours: Mon–Sat 09:00–20:00, Sun 09:00–19:00
     Computed in Europe/Sofia regardless of visitor TZ.            */
  function sofiaNow() {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Sofia',
      weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t)?.value;
    const wkMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: wkMap[get('weekday')] ?? new Date().getDay(),
      mins: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10)
    };
  }

  function hoursForDay(d) {
    if (d === 0) return { open: 9 * 60, close: 19 * 60, label: '09:00 – 19:00' };
    return { open: 9 * 60, close: 20 * 60, label: '09:00 – 20:00' };
  }

  function fmtMin(m) {
    const h = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    return `${h}:${mm}`;
  }

  function updateStatus() {
    const { day, mins } = sofiaNow();
    const { open, close } = hoursForDay(day);
    const isOpen = mins >= open && mins < close;
    let text;
    if (isOpen) {
      const left = close - mins;
      text = left <= 60
        ? `Open · closing ${fmtMin(close)}`
        : `Open · until ${fmtMin(close)}`;
    } else if (mins < open) {
      text = `Closed · opens ${fmtMin(open)}`;
    } else {
      const tomorrow = hoursForDay((day + 1) % 7);
      text = `Closed · opens ${fmtMin(tomorrow.open)} tomorrow`;
    }

    const pill = $('#status');
    if (pill) {
      pill.classList.toggle('is-open', isOpen);
      pill.classList.toggle('is-closed', !isOpen);
      $('.status-text', pill).textContent = text;
    }

    const live = $('#hours-live');
    if (live) {
      live.textContent = isOpen ? 'Open now' : 'Closed';
      live.classList.toggle('is-open', isOpen);
      live.classList.toggle('is-closed', !isOpen);
    }

    const footer = $('#footer-status');
    if (footer) footer.textContent = isOpen ? '• Open right now' : '• Closed at the moment';

    $$('#hours-list li').forEach(li => {
      li.classList.toggle('is-today', parseInt(li.dataset.day, 10) === day);
    });
  }
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  /* ---------- menu tabs ---------- */
  const tabs   = $$('.menu-tab');
  const panels = $$('.menu-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const name = tab.dataset.tab;
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(p => {
        const on = p.dataset.panel === name;
        p.classList.toggle('is-active', on);
        if (on) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
      applyFilter();
    });
  });

  /* ---------- diet filter ---------- */
  const chips = $$('.chip');
  let activeFilter = 'all';
  function applyFilter() {
    $$('.menu-card').forEach(card => {
      const diet = card.dataset.diet || '';
      const show =
        activeFilter === 'all' ||
        (activeFilter === 'veg'   && (diet === 'veg' || diet === 'vegan')) ||
        (activeFilter === 'vegan' && diet === 'vegan');
      card.classList.toggle('is-hidden', !show);
    });
  }
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      chips.forEach(c => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- reviews carousel ---------- */
  const track = $('#reviews-track');
  if (track) {
    const cards = $$('.review-card', track);
    const dotsWrap = $('#review-dots');
    const prev = $('#rev-prev');
    const next = $('#rev-next');

    let perView = window.innerWidth < 900 ? 1 : 2;
    let pages   = Math.max(1, cards.length - perView + 1);
    let idx     = 0;
    let timer   = null;

    function buildDots() {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < pages; i++) {
        const d = document.createElement('button');
        d.className = 'review-dot' + (i === idx ? ' is-active' : '');
        d.setAttribute('aria-label', `Review ${i + 1}`);
        d.addEventListener('click', () => go(i, true));
        dotsWrap.appendChild(d);
      }
    }

    function go(i, user) {
      idx = (i + pages) % pages;
      const card = cards[0];
      const step = card.offsetWidth + 24;
      track.style.transform = `translateX(-${idx * step}px)`;
      $$('.review-dot', dotsWrap).forEach((d, j) =>
        d.classList.toggle('is-active', j === idx));
      if (user) restart();
    }

    function tick() { go(idx + 1); }
    function start() { timer = setInterval(tick, 6500); }
    function restart() { clearInterval(timer); start(); }

    function recompute() {
      const next = window.innerWidth < 900 ? 1 : 2;
      if (next !== perView) {
        perView = next;
        pages = Math.max(1, cards.length - perView + 1);
        idx = Math.min(idx, pages - 1);
        buildDots();
      }
      go(idx);
    }

    buildDots();
    go(0);
    start();
    prev.addEventListener('click', () => go(idx - 1, true));
    next.addEventListener('click', () => go(idx + 1, true));
    window.addEventListener('resize', recompute);

    // pause on hover
    track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
    track.parentElement.addEventListener('mouseleave', start);

    // swipe
    let startX = 0, dx = 0, dragging = false;
    track.addEventListener('touchstart', e => {
      dragging = true; startX = e.touches[0].clientX; dx = 0;
      clearInterval(timer);
    }, { passive: true });
    track.addEventListener('touchmove', e => {
      if (!dragging) return;
      dx = e.touches[0].clientX - startX;
    }, { passive: true });
    track.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1), true);
      else start();
    });
  }

  /* ---------- lightbox ---------- */
  const lb       = $('#lightbox');
  const lbImg    = $('#lightbox-img');
  const lbClose  = $('#lightbox-close');
  const lbPrev   = $('#lightbox-prev');
  const lbNext   = $('#lightbox-next');
  const tiles    = $$('.gallery-tile');
  let lbIdx = 0;

  function openLb(i) {
    lbIdx = i;
    lbImg.src = tiles[lbIdx].dataset.src;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function stepLb(d) {
    lbIdx = (lbIdx + d + tiles.length) % tiles.length;
    lbImg.style.opacity = 0;
    setTimeout(() => {
      lbImg.src = tiles[lbIdx].dataset.src;
      lbImg.style.opacity = 1;
    }, 150);
  }
  tiles.forEach((t, i) => t.addEventListener('click', () => openLb(i)));
  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', () => stepLb(-1));
  lbNext.addEventListener('click', () => stepLb(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft')  stepLb(-1);
    if (e.key === 'ArrowRight') stepLb(1);
  });
  lbImg.style.transition = 'opacity .25s ease';

  /* ---------- newsletter (decorative) ---------- */
  const form = $('#newsletter');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#news-email');
      const msg   = $('#news-msg');
      const v     = input.value.trim();
      const ok    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (!ok) {
        msg.textContent = 'Please enter a valid email — we promise to use it kindly.';
        msg.style.color = '#E89B7E';
        return;
      }
      msg.textContent = `Thank you! We'll send the first note from the oven soon, ${v.split('@')[0]}.`;
      msg.style.color = '';
      input.value = '';
    });
  }

  /* ---------- subtle hero parallax ---------- */
  const heroImg = $('.hero-bg img');
  if (heroImg && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroImg.style.transform = `scale(1.05) translateY(${y * 0.15}px)`;
      }
    }, { passive: true });
  }
})();
