/* DEVLINQ — site interactions */
{
  // Set your WhatsApp number here (country code + number, digits only), e.g. '15551234567'.
  // While empty, WhatsApp buttons fall back to email.
  const WHATSAPP = '';
  const EMAIL = 'hello@devlinq.com';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const desktop = window.matchMedia('(min-width: 1181px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const hdr = $('#hdr');
  const yr = $('#yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* WhatsApp links */
  for (const a of $$('[data-wa]')) {
    if (WHATSAPP) {
      a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi DEVLINQ, I would like to talk about a project.')}`;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.href = `mailto:${EMAIL}?subject=${encodeURIComponent('New project')}`;
    }
  }

  /* header: solid after scrolling past the top */
  const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mega menus */
  const dds = $$('.dd');
  let closeTimer = 0;
  let megaOpen = false;
  let mobileOpen = false;
  const syncHeader = () => hdr.classList.toggle('menu-open', megaOpen || mobileOpen);
  const openMenu = (id) => {
    clearTimeout(closeTimer);
    for (const dd of dds) {
      const on = dd.dataset.menu === id;
      dd.classList.toggle('open', on);
      $('button', dd).setAttribute('aria-expanded', String(on));
      $('#' + dd.dataset.menu).classList.toggle('open', on);
    }
    megaOpen = Boolean(id);
    syncHeader();
  };
  const closeSoon = () => { closeTimer = setTimeout(() => openMenu(null), 140); };

  for (const dd of dds) {
    const panel = $('#' + dd.dataset.menu);
    dd.addEventListener('mouseenter', () => desktop.matches && openMenu(dd.dataset.menu));
    dd.addEventListener('mouseleave', () => desktop.matches && closeSoon());
    panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    panel.addEventListener('mouseleave', () => desktop.matches && closeSoon());
    $('button', dd).addEventListener('click', () => openMenu(dd.classList.contains('open') ? null : dd.dataset.menu));
    for (const a of $$('a', panel)) a.addEventListener('click', () => openMenu(null));
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openMenu(null); setMobile(false); } });
  document.addEventListener('click', (e) => { if (megaOpen && !hdr.contains(e.target)) openMenu(null); });

  /* mobile menu */
  const burger = $('.burger');
  const mnav = $('#mnav');
  const setMobile = (on) => {
    mobileOpen = on;
    document.body.classList.toggle('mnav-open', on);
    burger.setAttribute('aria-expanded', String(on));
    burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
    syncHeader();
    document.documentElement.style.overflow = on ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMobile(!document.body.classList.contains('mnav-open')));
  for (const a of $$('a', mnav)) a.addEventListener('click', () => setMobile(false));
  desktop.addEventListener('change', (e) => { if (e.matches) setMobile(false); });

  /* roadmap slider (native scroller + buttons + arrow keys) */
  const track = $('#rmTrack');
  const bar = $('#rmBar');
  const prev = $('#rmPrev');
  const next = $('#rmNext');
  if (track) {
    const step = () => {
      const item = $('.rm-item', track);
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item ? item.getBoundingClientRect().width + gap : track.clientWidth;
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: reduced.matches ? 'auto' : 'smooth' });
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const seen = (track.scrollLeft + track.clientWidth) / track.scrollWidth;
      bar.style.width = `${Math.min(100, Math.max(0, seen * 100))}%`;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    track.addEventListener('scroll', sync, { passive: true });
    const rmResize = new ResizeObserver(sync);
    rmResize.observe(track);
    sync();
  }

  /* reveal on scroll */
  const items = $$('.rv');
  if ('IntersectionObserver' in window && !reduced.matches) {
    const revealer = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (const el of items) revealer.observe(el);
  } else {
    for (const el of items) el.classList.add('in');
  }

  /* active nav link */
  const links = $$('.nav [data-spy]');
  const spyTargets = links.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean);
  let spyQueued = false;
  const spy = () => {
    spyQueued = false;
    const line = window.scrollY + window.innerHeight * 0.45;
    let current = spyTargets[0];
    for (const s of spyTargets) if (s.getBoundingClientRect().top + window.scrollY <= line) current = s;
    for (const a of links) a.classList.toggle('on', a.dataset.spy === current.id);
  };
  window.addEventListener('scroll', () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();
}
