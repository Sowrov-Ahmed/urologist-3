/* Shared layout + UI helpers: header, off-canvas drawer, footer, floating actions,
   scroll animations, parallax, accordions, forms and reusable section builders. */
(function () {
  'use strict';
  var S = window.SITE, SV = window.SERVICES, CHS = window.CHAMBERS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;
  var page = document.body.dataset.page || '';

  /* ---------- Icons ---------- */
  var ICONS = {
    arrow: 'M5 12h14M13 5l7 7-7 7', check: 'M20 6 9 17l-5-5', down: 'm6 9 6 6 6-6', x: 'M18 6 6 18M6 6l12 12', menu: 'M4 7h16M4 12h16M4 17h16',
    plus: 'M12 5v14M5 12h14', up: 'M12 19V5M5 12l7-7 7 7', left: 'M15 18l-6-6 6-6', right: 'M9 18l6-6-6-6',
    phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
    quote: 'M10 11H6a4 4 0 0 1 4-4V5a6 6 0 0 0-6 6v8h6v-8zm10 0h-4a4 4 0 0 1 4-4V5a6 6 0 0 0-6 6v8h6v-8z',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
    drop: '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.300-7-12.300z"/>',
    kidney: '<path d="M9 3C5.500 3 3 6.500 3 11.500S5.500 21 9 21c2.500 0 3-2 3-4 0-1.500-1-2.200-1-4s1-2.500 1-4.500C12 5 11 3 9 3z"/><path d="M15 6.500c3 .5 6 2.500 6 6.500s-3 7-6 7"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    heart: 'M20.800 4.600a5.500 5.500 0 0 0-7.800 0L12 5.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800l1 1.100L12 21.200l7.800-7.700 1-1.100a5.500 5.500 0 0 0 0-7.800z',
    baby: '<circle cx="12" cy="12" r="10"/><path d="M9 10h.01M15 10h.01M8.500 15c2 2 5 2 7 0"/>',
    steth: '<path d="M5 3v6a4 4 0 0 0 8 0V3"/><path d="M9 13v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
    whatsapp: '<path d="M3 21l1.700-5A9 9 0 1 1 8 19.300L3 21z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1.200-1.600-2.200-1.100-1 .9c-1.100-.5-2-1.500-2.500-2.500l.9-1-1.100-2.200L9 8.500z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 13.500 6.800 4M15.400 6.500l-6.800 4"/>',
    facebook: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
    youtube: '<path d="M22 8.500a3 3 0 0 0-2-2C18 6 12 6 12 6s-6 0-8 .5a3 3 0 0 0-2 2C1.500 10 1.500 12 1.500 12s0 2 .5 3.500a3 3 0 0 0 2 2C6 18 12 18 12 18s6 0 8-.5a3 3 0 0 0 2-2c.5-1.500.5-3.500.5-3.500s0-2-.5-3.500z"/><path d="m10 15 5-3-5-3z"/>',
    activity: 'M22 12h-4l-3 9L9 3l-3 9H2', download: 'M12 3v12m0 0 4-4m-4 4-4-4M4 21h16', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>', moon: 'M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
  };
  var FILLED = { star: 1, quote: 1, facebook: 1 };
  function ic(n, c) {
    var d = ICONS[n] || ''; var inner = d.charAt(0) === '<' ? d : '<path d="' + d + '"/>';
    var f = FILLED[n];
    return '<svg viewBox="0 0 24 24" aria-hidden="true" class="shrink-0 ' + (c || 'h-5 w-5') + '" fill="' + (f ? 'currentColor' : 'none') + '" stroke="' + (f ? 'none' : 'currentColor') + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
  }

  /* ---------- Utilities ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bdt(n) { return 'BDT ' + Number(n).toLocaleString('en-IN'); }
  function q(name) { return new URLSearchParams(location.search).get(name); }
  function fmtDate(d) { return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function stars(n, c) { var s = ''; for (var i = 0; i < 5; i++) s += ic('star', (c || 'h-4 w-4') + (i < n ? ' text-gold' : ' text-white/20')); return '<span class="inline-flex gap-0.5" role="img" aria-label="' + n + ' out of 5 stars">' + s + '</span>'; }
  function initials(n) { return n.replace(/^(Dr\.|Prof\.|Md\.)\s*/i, '').split(' ').slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }
  function avatar(n, c) { return '<span class="grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-sea to-forest font-semibold text-white ' + (c || 'h-12 w-12 text-sm') + '" aria-hidden="true">' + initials(n) + '</span>'; }
  function chamber(id) { return CHS.filter(function (c) { return c.id === id; })[0]; }
  function service(id) { return SV.filter(function (c) { return c.id === id; })[0]; }
  function mapEmbed(qs, cls) { return '<iframe title="Map showing ' + esc(qs) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="' + (cls || 'h-full w-full') + ' border-0" src="https://www.google.com/maps?q=' + encodeURIComponent(qs) + '&output=embed"></iframe>'; }
  function toast(msg) {
    var t = document.createElement('div');
    t.setAttribute('role', 'status');
    t.className = 'fixed left-1/2 top-24 z-[90] -translate-x-1/2 animate-pop rounded-full bg-pine px-6 py-3 text-sm font-medium text-white shadow-2xl ring-1 ring-mint/40';
    t.innerHTML = '<span class="mr-2 text-mint">●</span>' + esc(msg);
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3600);
  }

  /* ---------- Buttons & fields ---------- */
  var BTN = {
    mint: 'inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-mint/20 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-mint/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint',
    ghost: 'inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint',
    dark: 'inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pine/20 transition duration-300 hover:-translate-y-0.5 hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea',
    outline: 'inline-flex items-center justify-center gap-2 rounded-full border border-pine/25 px-6 py-3.5 text-sm font-semibold text-pine transition duration-300 hover:-translate-y-0.5 hover:border-sea hover:bg-sea hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea'
  };
  var INPUT = 'w-full rounded-xl border border-ink/10 bg-mist/70 px-4 py-3.5 text-base text-ink placeholder-ink/40 sm:text-sm outline-none transition focus:border-sea focus:bg-white focus:ring-4 focus:ring-mint/30 aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-100';
  function err(id) { return '<p id="e-' + id + '" data-err="' + id + '" class="mt-1.5 hidden text-xs font-medium text-red-600" role="alert"></p>'; }
  function label(id, text, req) { return '<label for="f-' + id + '" class="mb-2 block text-sm font-semibold text-pine">' + text + (req === false ? ' <span class="font-normal text-ink/45">(optional)</span>' : '<span class="text-sea"> *</span>') + '</label>'; }
  function field(o) {
    return '<div>' + label(o.id, o.label, o.req) + '<div class="relative">' + (o.icon ? '<span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40">' + ic(o.icon, 'h-4 w-4') + '</span>' : '') +
      '<input id="f-' + o.id + '" name="' + o.id + '" type="' + (o.type || 'text') + '" placeholder="' + (o.ph || '') + '" autocomplete="' + (o.ac || 'off') + '" aria-describedby="e-' + o.id + '" class="' + INPUT + (o.icon ? ' pl-11' : '') + '"></div>' + err(o.id) + '</div>';
  }
  function select(o) { return '<div>' + label(o.id, o.label) + '<select id="f-' + o.id + '" name="' + o.id + '" aria-describedby="e-' + o.id + '" class="' + INPUT + '">' + o.opts + '</select>' + err(o.id) + '</div>'; }
  function textarea(o) { return '<div>' + label(o.id, o.label, o.req) + '<textarea id="f-' + o.id + '" name="' + o.id + '" rows="' + (o.rows || 4) + '" placeholder="' + (o.ph || '') + '" aria-describedby="e-' + o.id + '" class="' + INPUT + ' resize-none"></textarea>' + err(o.id) + '</div>'; }
  var RULES = {
    req: function (m) { return function (v) { return v ? '' : m; }; },
    name: function (v) { return v.length < 3 ? 'Please enter your full name.' : ''; },
    phone: function (v) { return /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Bangladeshi mobile number, e.g. 01713482910.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'; },
    pass: function (v) { return v.length < 8 ? 'Use at least 8 characters.' : ''; }
  };
  function validate(form, rules) {
    var first = null, ok = true;
    Object.keys(rules).forEach(function (k) {
      var el = form.elements[k]; if (!el) return;
      var msg = rules[k](String(el.value).trim()), e = $('[data-err="' + k + '"]', form);
      if (e) { e.textContent = msg; e.classList.toggle('hidden', !msg); }
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { ok = false; if (!first) first = el; }
    });
    if (first) first.focus();
    return ok;
  }

  /* ---------- Shell: header, drawer, footer ---------- */
  var NAV = [
    { l: 'Home', h: 'index.html', k: 'home' }, { l: 'About', h: 'about.html', k: 'about' },
    { l: 'Services', h: 'services.html', k: 'services', kids: 1 }, { l: 'Chambers', h: 'chambers.html', k: 'chambers' },
    { l: 'Contact', h: 'contact.html', k: 'contact' }
  ];
  var activeKey = { 'service-details': 'services' }[page] || page;
  var isActive = function (n) { return n.k === activeKey; };

  function logo() {
    return '<a href="index.html" class="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint" aria-label="' + S.name + ', home">' +
      '<span class="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-mint to-sea text-ink shadow-lg shadow-mint/20 transition duration-500 group-hover:rotate-[8deg]">' +
      '<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.500S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.500-7-12.500z"/><path d="M12 11v6M9 14h6"/></svg></span>' +
      '<span class="leading-tight"><span class="block font-display text-lg font-semibold text-white">' + S.name + '</span>' +
      '<span class="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.2em] text-mint/90">Consultant Urologist</span></span></a>';
  }

  function renderHeader() {
    var dd = SV.map(function (s) {
      return '<a href="service-details.html?s=' + s.id + '" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/10 hover:text-mint"><span class="grid h-9 w-9 place-items-center rounded-lg bg-mint/10 text-mint">' + ic(s.icon, 'h-4 w-4') + '</span>' + s.title + '</a>';
    }).join('');
    var links = NAV.map(function (n) {
      var a = isActive(n) ? 'text-mint' : 'text-white/80 hover:text-white';
      var dot = '<span class="absolute inset-x-3 -bottom-0.5 xl:inset-x-4 h-0.5 origin-left rounded bg-mint transition-transform duration-300 ' + (isActive(n) ? 'scale-x-100' : 'scale-x-0 group-hover/l:scale-x-100') + '"></span>';
      if (n.kids) {
        return '<li class="group relative"><a href="' + n.h + '" class="group/l relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-medium transition xl:px-4 ' + a + '">' + n.l + ic('down', 'h-3.5 w-3.5 transition group-hover:rotate-180') + dot + '</a>' +
          '<div class="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 translate-y-3 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"><div class="rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-2xl backdrop-blur-xl">' + dd +
          '<a href="services.html" class="mt-1 flex items-center justify-between rounded-xl bg-mint/10 px-4 py-3 text-sm font-semibold text-mint transition hover:bg-mint hover:text-ink">All services ' + ic('arrow', 'h-4 w-4') + '</a></div></div></li>';
      }
      return '<li><a href="' + n.h + '" class="group/l relative inline-block whitespace-nowrap px-3 py-2 text-sm font-medium transition xl:px-4 ' + a + '"' + (isActive(n) ? ' aria-current="page"' : '') + '>' + n.l + dot + '</a></li>';
    }).join('');

    var mob = NAV.map(function (n) {
      var a = isActive(n) ? 'text-mint' : 'text-white';
      if (n.kids) {
        var id = 'm-sub';
        return '<li class="border-b border-white/10"><div class="flex items-center"><a href="' + n.h + '" class="flex-1 py-4 text-lg font-medium ' + a + '">' + n.l + '</a>' +
          '<button data-acc aria-expanded="false" aria-controls="' + id + '" aria-label="Toggle services submenu" class="grid h-10 w-10 place-items-center rounded-full text-white/70 hover:bg-white/10"><span data-ico class="transition-transform duration-300">' + ic('plus', 'h-5 w-5') + '</span></button></div>' +
          '<div id="' + id + '" class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300"><ul class="overflow-hidden">' + SV.map(function (s) { return '<li><a href="service-details.html?s=' + s.id + '" class="flex items-center gap-3 py-2.5 pl-3 text-sm text-pale hover:text-mint">' + ic(s.icon, 'h-4 w-4 text-mint') + s.title + '</a></li>'; }).join('') + '<li class="pb-3"></li></ul></div></li>';
      }
      return '<li class="border-b border-white/10"><a href="' + n.h + '" class="block py-4 text-lg font-medium ' + a + '">' + n.l + '</a></li>';
    }).join('');

    $('#site-header').innerHTML =
      '<a href="#main" class="sr-only z-[100] rounded-lg bg-mint px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>' +
      '<div id="progress" class="fixed left-0 top-0 z-[60] h-0.5 w-0 bg-gradient-to-r from-sea via-mint to-gold"></div>' +
      '<header id="hdr" class="fixed inset-x-0 top-0 z-50 py-4 transition-all duration-500">' +
      '<div class="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">' + logo() +
      '<nav aria-label="Primary" class="hidden lg:block"><ul class="flex items-center gap-1">' + links + '</ul></nav>' +
      '<div class="hidden items-center gap-3 lg:flex"><a href="sign-in.html" class="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white/85 transition hover:text-mint">' + ic('user', 'h-4 w-4') + 'Sign in</a>' +
      '<a href="appointment.html" class="' + BTN.mint + ' !py-3 whitespace-nowrap">Appointment ' + ic('arrow', 'h-4 w-4 shrink-0') + '</a></div>' +
      '<button id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="drawer" class="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-mint hover:text-mint lg:hidden">' + ic('menu', 'h-6 w-6') + '</button></div></header>' +
      '<div id="overlay" class="pointer-events-none fixed inset-0 z-[70] bg-ink/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 lg:hidden"></div>' +
      '<aside id="drawer" inert role="dialog" aria-modal="true" aria-label="Site navigation" class="fixed right-0 top-0 z-[80] flex h-[100dvh] w-[88%] max-w-sm translate-x-full flex-col bg-pine text-white shadow-2xl shadow-black/60 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:hidden">' +
      '<div class="flex items-center justify-between border-b border-white/10 px-5 py-4">' + logo() + '<button id="closeBtn" aria-label="Close menu" class="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-2xl leading-none transition hover:rotate-90 hover:border-mint hover:text-mint">&times;</button></div>' +
      '<nav aria-label="Mobile" class="flex-1 overflow-y-auto px-6"><ul>' + mob + '</ul>' +
      '<div class="mt-6 space-y-3 text-sm text-pale"><a href="tel:' + S.tel + '" class="flex items-center gap-3 hover:text-mint">' + ic('phone', 'h-4 w-4 text-mint') + S.phone + '</a><a href="mailto:' + S.email + '" class="flex items-center gap-3 hover:text-mint">' + ic('mail', 'h-4 w-4 text-mint') + S.email + '</a></div></nav>' +
      '<div class="grid gap-3 border-t border-white/10 p-6"><a href="appointment.html" class="' + BTN.mint + '">Book appointment ' + ic('arrow', 'h-4 w-4') + '</a><a href="sign-in.html" class="' + BTN.ghost + '">' + ic('user', 'h-4 w-4') + 'Sign in</a></div></aside>';
  }

  function renderFooter() {
    var quick = [['Services', 'services.html'], ['Chambers', 'chambers.html'], ['Blog', 'blog.html'], ['Testimonials', 'testimonials.html'], ['FAQs', 'faqs.html'], ['Contact', 'contact.html']];
    var li = function (h, t) { return '<li><a href="' + h + '" class="group inline-flex items-center gap-2 text-sm text-pale transition hover:text-mint"><span class="h-px w-0 bg-mint transition-all duration-300 group-hover:w-4"></span>' + t + '</a></li>'; };
    $('#site-footer').innerHTML =
      '<footer class="relative overflow-hidden bg-ink text-white"><div aria-hidden="true" class="absolute -left-32 top-40 h-96 w-96 animate-blob rounded-full bg-sea/15 blur-3xl"></div>' +
      '<div class="relative mx-auto max-w-7xl px-5 pb-8 pt-20 lg:px-8">' +
      '<div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-mint via-[#4fd0a6] to-sea p-8 text-ink shadow-2xl shadow-mint/10 sm:p-12" data-reveal>' +
      '<div aria-hidden="true" class="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/20"></div>' +
      '<div class="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"><div class="max-w-xl"><h2 class="font-display text-3xl font-semibold leading-tight sm:text-4xl">Your health deserves a specialist’s full attention.</h2><p class="mt-3 text-ink/75">Book a consultation in Gulshan, Dhanmondi or Chattogram, or speak to our team today.</p></div>' +
      '<div class="flex flex-wrap gap-3"><a href="appointment.html" class="' + BTN.dark + '">Book appointment ' + ic('arrow', 'h-4 w-4') + '</a><a href="tel:' + S.tel + '" class="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3.5 text-sm font-semibold transition hover:bg-ink hover:text-white">' + ic('phone', 'h-4 w-4') + S.phone + '</a></div></div></div>' +
      '<div class="mt-16 grid gap-12 lg:grid-cols-12"><div class="lg:col-span-4">' + logo() + '<p class="mt-5 max-w-sm text-sm leading-relaxed text-pale">' + S.title + '. Modern, minimally invasive care for kidney, prostate, bladder and men’s health across Dhaka and Chattogram.</p>' +
      '<div class="mt-6 flex gap-3">' + S.social.map(function (s) { return '<a href="' + s.h + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.n + '" class="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-pale transition duration-300 hover:-translate-y-1 hover:border-mint hover:bg-mint hover:text-ink">' + ic(s.i, 'h-4 w-4') + '</a>'; }).join('') + '</div></div>' +
      '<div class="lg:col-span-2"><h3 class="text-sm font-semibold uppercase tracking-[.16em] text-mint">Explore</h3><ul class="mt-5 space-y-3">' + quick.map(function (x) { return li(x[1], x[0]); }).join('') + '</ul></div>' +
      '<div class="lg:col-span-3"><h3 class="text-sm font-semibold uppercase tracking-[.16em] text-mint">Services</h3><ul class="mt-5 space-y-3">' + SV.map(function (s) { return li('service-details.html?s=' + s.id, s.title); }).join('') + '</ul></div>' +
      '<div class="lg:col-span-3"><h3 class="text-sm font-semibold uppercase tracking-[.16em] text-mint">Visit & Contact</h3><ul class="mt-5 space-y-4 text-sm text-pale">' +
      '<li class="flex gap-3">' + ic('pin', 'mt-0.5 h-4 w-4 shrink-0 text-mint') + '<span>' + CHS[0].address + '</span></li>' +
      '<li class="flex gap-3">' + ic('clock', 'mt-0.5 h-4 w-4 shrink-0 text-mint') + '<span>' + CHS[0].daysLabel + ', ' + CHS[0].timeLabel + '</span></li>' +
      '<li><a href="tel:' + S.tel + '" class="flex gap-3 hover:text-mint">' + ic('phone', 'mt-0.5 h-4 w-4 shrink-0 text-mint') + S.phone + '</a></li>' +
      '<li><a href="mailto:' + S.email + '" class="flex gap-3 break-all hover:text-mint">' + ic('mail', 'mt-0.5 h-4 w-4 shrink-0 text-mint') + S.email + '</a></li></ul></div></div>' +
      '<p class="mt-12 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-pale">' + ic('info', 'mr-2 inline h-4 w-4 text-gold') + 'Information on this website is for general awareness and does not replace a medical consultation. In an emergency, call 999 or go to the nearest hospital.</p>' +
      '<div class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-pale sm:flex-row sm:text-left"><p>© ' + new Date().getFullYear() + ' ' + S.name + '. ' + S.reg + '. All rights reserved.</p>' +
      '<ul class="flex flex-wrap justify-center gap-x-6 gap-y-2"><li><a class="hover:text-mint" href="terms.html">Terms & Conditions</a></li><li><a class="hover:text-mint" href="privacy.html">Privacy Policy</a></li><li><a class="hover:text-mint" href="sign-in.html">Patient sign in</a></li></ul></div></div>' +
      '<div aria-hidden="true" class="pointer-events-none relative mt-6 select-none overflow-hidden whitespace-nowrap pb-2 text-center font-display text-[12.5vw] font-bold leading-[1.1] text-transparent [-webkit-text-stroke:1px_rgba(107,227,179,.16)]">Nabila Rahman</div></footer>' +
      '<a href="https://wa.me/' + S.wa + '?text=' + encodeURIComponent('Assalamu alaikum, I would like to book an appointment with Dr. Nabila Rahman.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" class="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition duration-300 hover:scale-110 hover:shadow-[#25D366]/50 focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"><span aria-hidden="true" class="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-[#25D366]"></span><span class="animate-wiggle">' + ic('whatsapp', 'h-7 w-7') + '</span></a>' +
      '<button id="toTop" type="button" aria-label="Scroll to top" class="pointer-events-none fixed bottom-24 right-5 z-40 grid h-12 w-12 translate-y-4 place-items-center rounded-full border border-mint/40 bg-pine/90 text-mint opacity-0 shadow-lg backdrop-blur transition duration-300 hover:bg-mint hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint">' + ic('up', 'h-5 w-5') + '</button>';
  }

  /* ---------- Drawer behaviour ---------- */
  function bindDrawer() {
    var drawer = $('#drawer'), overlay = $('#overlay'), btn = $('#menuBtn'), last;
    function open() {
      last = document.activeElement; drawer.inert = false; drawer.classList.remove('translate-x-full');
      overlay.classList.remove('opacity-0', 'pointer-events-none');
      document.documentElement.classList.add('overflow-hidden'); document.body.classList.add('overflow-hidden');
      btn.setAttribute('aria-expanded', 'true'); setTimeout(function () { $('#closeBtn').focus(); }, 60);
    }
    function close() {
      drawer.classList.add('translate-x-full'); overlay.classList.add('opacity-0', 'pointer-events-none'); drawer.inert = true;
      document.documentElement.classList.remove('overflow-hidden'); document.body.classList.remove('overflow-hidden');
      btn.setAttribute('aria-expanded', 'false'); if (last) last.focus();
    }
    btn.addEventListener('click', open); $('#closeBtn').addEventListener('click', close); overlay.addEventListener('click', close);
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (drawer.inert) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        var f = $$('a[href],button', drawer).filter(function (x) { return x.offsetParent !== null; });
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && !drawer.inert) close(); });
  }

  /* ---------- Motion: scroll state, reveal, parallax, counters ---------- */
  var par = [];
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    var hdr = $('#hdr'), solid = y > 24;
    hdr.classList.toggle('bg-ink/85', solid); hdr.classList.toggle('backdrop-blur-xl', solid); hdr.classList.toggle('shadow-lg', solid);
    hdr.classList.toggle('shadow-black/20', solid); hdr.classList.toggle('py-3', solid); hdr.classList.toggle('py-4', !solid);
    $('#progress').style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    var t = $('#toTop'), show = y > 600;
    t.classList.toggle('opacity-0', !show); t.classList.toggle('translate-y-4', !show); t.classList.toggle('pointer-events-none', !show);
    if (!reduce) {
      var vh = window.innerHeight;
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return;
        var c = r.top + r.height / 2 - vh / 2;
        el.style.translate = '0 ' + (-c * parseFloat(el.dataset.parallax)).toFixed(1) + 'px';
      });
    }
  }
  var ticking = false;
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }

  var FROM = { up: 'translate-y-10', down: '-translate-y-10', left: '-translate-x-6', right: 'translate-x-6', zoom: 'scale-90', fade: '' };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.remove('opacity-0'); if (el._f) el.classList.remove(el._f); el.classList.add('opacity-100');
      setTimeout(function () { el.classList.remove('transition-all', 'duration-1000', 'ease-out'); el.style.transitionDelay = ''; }, 1300 + (+el.dataset.delay || 0));
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;

  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1800;
      (function step(t) {
        var p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 4));
        el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-IN')) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.4 }) : null;

  function activate() {
    $$('[data-reveal]:not([data-rv])').forEach(function (el) {
      el.dataset.rv = 1; if (reduce || !io) return;
      var kind = el.dataset.reveal || 'up'; if ((kind === 'left' || kind === 'right') && window.innerWidth < 1024) kind = 'up';
      var f = FROM[kind] || FROM.up; el._f = f;
      el.classList.add('opacity-0', 'transition-all', 'duration-1000', 'ease-out'); if (f) el.classList.add(f);
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
      io.observe(el);
    });
    $$('[data-count]:not([data-cv])').forEach(function (el) { el.dataset.cv = 1; if (cio && !reduce) { el.textContent = '0' + (el.dataset.suffix || ''); cio.observe(el); } else { el.textContent = el.dataset.count + (el.dataset.suffix || ''); } });
    par = $$('[data-parallax]');
    $$('[data-mouse]:not([data-mv])').forEach(function (box) {
      box.dataset.mv = 1; if (reduce) return;
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        $$('[data-depth]', box).forEach(function (el) { var d = parseFloat(el.dataset.depth); el.style.translate = (x * d).toFixed(1) + 'px ' + (y * d).toFixed(1) + 'px'; });
      });
      box.addEventListener('pointerleave', function () { $$('[data-depth]', box).forEach(function (el) { el.style.translate = '0 0'; }); });
    });
    $$('[data-booking]:not([data-bv])').forEach(bindBooking);
    onScroll();
  }

  /* ---------- Accordion (FAQ + drawer submenu) ---------- */
  function setAcc(b, open) {
    b.setAttribute('aria-expanded', open); var p = document.getElementById(b.getAttribute('aria-controls'));
    p.classList.toggle('grid-rows-[1fr]', open); p.classList.toggle('grid-rows-[0fr]', !open);
    var i = $('[data-ico]', b); if (i) i.classList.toggle('rotate-45', open);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-acc]'); if (!b) return;
    var open = b.getAttribute('aria-expanded') === 'true', g = b.closest('[data-acc-group]');
    if (g && !open) $$('[data-acc][aria-expanded="true"]', g).forEach(function (x) { setAcc(x, false); });
    setAcc(b, !open);
  });
  function faqList(items) {
    return '<div data-acc-group class="space-y-3">' + items.map(function (f, i) {
      var id = 'acc-' + (++uid);
      return '<div class="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition hover:border-sea/40 hover:shadow-md" data-reveal data-delay="' + (i * 60) + '"><h3><button type="button" data-acc aria-expanded="false" aria-controls="' + id + '" class="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-pine focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sea sm:px-6">' + f.q +
        '<span data-ico class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-sea transition-transform duration-300">' + ic('plus', 'h-4 w-4') + '</span></button></h3>' +
        '<div id="' + id + '" class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500"><div class="overflow-hidden"><p class="px-5 pb-6 text-sm leading-relaxed text-ink/70 sm:px-6">' + f.a + '</p></div></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- Reusable section builders ---------- */
  function heading(o) {
    var d = o.dark;
    return '<div class="max-w-2xl ' + (o.center ? 'mx-auto text-center' : '') + '" data-reveal><span class="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[.16em] ' + (d ? 'border-mint/30 bg-mint/10 text-mint' : 'border-sea/30 bg-sea/10 text-sea') + '"><span class="h-1.5 w-1.5 rounded-full bg-current"></span>' + o.eyebrow + '</span>' +
      '<h2 class="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ' + (d ? 'text-white' : 'text-pine') + '">' + o.title + '</h2>' +
      (o.sub ? '<p class="mt-4 text-base leading-relaxed ' + (d ? 'text-pale' : 'text-ink/65') + '">' + o.sub + '</p>' : '') + '</div>';
  }
  function hero(o) {
    var pb = o.overlap ? 'pb-28 sm:pb-32 lg:pb-40' : 'pb-16 lg:pb-24';
    return '<section class="relative isolate overflow-hidden bg-pine text-white"><div class="absolute inset-0 -z-10 overflow-hidden"><div data-parallax=".18" class="absolute inset-x-0 -top-[25%] h-[150%]">' + IMG.tag(o.img || 'lobby', { cls: 'h-full w-full object-cover opacity-30', eager: 1, alt: '', pos: o.pos || '70% 30%' }) + '</div>' +
      '<div class="absolute inset-0 bg-gradient-to-b from-ink/80 via-pine/85 to-pine"></div><div class="absolute inset-0 bg-[radial-gradient(50%_70%_at_85%_20%,rgba(107,227,179,.18),transparent_70%)]"></div></div>' +
      '<div aria-hidden="true" data-parallax="-.12" class="absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full border border-dashed border-mint/25 animate-spin-slow lg:h-[28rem] lg:w-[28rem]"></div>' +
      '<div aria-hidden="true" data-parallax=".1" class="absolute -left-20 bottom-0 -z-10 h-56 w-56 animate-blob rounded-full bg-mint/10 blur-3xl"></div>' +
      '<div class="mx-auto max-w-7xl px-5 pt-32 lg:px-8 lg:pt-44 ' + pb + '"><span class="inline-flex animate-rise items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-mint"><span class="h-1.5 w-1.5 rounded-full bg-mint"></span>' + o.eyebrow + '</span>' +
      '<h1 class="mt-5 max-w-3xl animate-rise text-balance break-words font-display text-[2rem] font-semibold leading-[1.12] [animation-delay:120ms] sm:text-5xl lg:text-6xl">' + o.title + '</h1>' +
      (o.sub ? '<p class="mt-5 max-w-xl animate-rise text-base text-pale [animation-delay:240ms] sm:text-lg">' + o.sub + '</p>' : '') + (o.extra ? '<div class="mt-8 animate-rise [animation-delay:360ms]">' + o.extra + '</div>' : '') + '</div>' +
      '<div class="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent"></div></section>';
  }
  function serviceCard(s, i) {
    return '<article data-reveal data-delay="' + ((i % 3) * 120) + '" class="h-full"><a href="service-details.html?s=' + s.id + '" class="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-forest/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea">' +
      '<div class="relative aspect-[16/10] overflow-hidden bg-forest">' + IMG.tag(s.img, { cls: 'h-full w-full object-cover transition duration-700 group-hover:scale-110', alt: s.title }) + '<div class="absolute inset-0 bg-gradient-to-t from-pine/50 to-transparent"></div>' +
      '<span class="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-pine/85 text-mint backdrop-blur transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-mint group-hover:text-ink">' + ic(s.icon, 'h-6 w-6') + '</span></div>' +
      '<div class="flex flex-1 flex-col p-6"><h3 class="font-display text-xl font-semibold leading-snug text-pine">' + s.title + '</h3><p class="mt-2 flex-1 text-sm leading-relaxed text-ink/65">' + s.short + '</p>' +
      '<div class="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-sm"><span class="text-ink/60">From <strong class="font-semibold text-pine">' + bdt(s.from) + '</strong></span><span class="inline-flex items-center gap-1.5 font-semibold text-sea transition-all duration-300 group-hover:gap-3">Details ' + ic('arrow', 'h-4 w-4') + '</span></div></div></a></article>';
  }
  function postCard(p, i) {
    return '<article data-reveal data-delay="' + ((i % 3) * 120) + '" class="h-full"><a href="blog-details.html?p=' + p.id + '" class="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-forest/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea">' +
      '<div class="relative aspect-[16/10] overflow-hidden bg-forest">' + IMG.tag(p.img, { cls: 'h-full w-full object-cover transition duration-700 group-hover:scale-110', alt: p.title }) + '<span class="absolute left-4 top-4 rounded-full bg-pine/85 px-3 py-1 text-xs font-semibold text-mint backdrop-blur">' + p.cat + '</span></div>' +
      '<div class="flex flex-1 flex-col p-6"><div class="flex items-center gap-3 text-xs text-ink/55"><time datetime="' + p.date + '">' + fmtDate(p.date) + '</time><span aria-hidden="true">•</span><span>' + p.read + ' min read</span></div>' +
      '<h3 class="mt-3 font-display text-xl font-semibold leading-snug text-pine transition group-hover:text-sea">' + p.title + '</h3><p class="mt-2 flex-1 text-sm leading-relaxed text-ink/65">' + p.excerpt + '</p>' +
      '<span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sea transition-all duration-300 group-hover:gap-3">Read article ' + ic('arrow', 'h-4 w-4') + '</span></div></a></article>';
  }
  function testimonialCard(t, dark, i) {
    return '<figure data-reveal data-delay="' + ((i || 0) % 3 * 100) + '" class="h-full"><div class="flex h-full flex-col rounded-3xl p-7 transition duration-500 hover:-translate-y-1.5 ' + (dark ? 'border border-white/10 bg-white/[.06] backdrop-blur hover:border-mint/40 hover:bg-white/10' : 'bg-white shadow-sm ring-1 ring-ink/5 hover:shadow-2xl hover:shadow-forest/10') + '">' +
      '<div class="flex items-center justify-between">' + ic('quote', 'h-9 w-9 ' + (dark ? 'text-mint/70' : 'text-sea/50')) + stars(5) + '</div>' +
      '<blockquote class="mt-5 flex-1 text-[15px] leading-relaxed ' + (dark ? 'text-white/85' : 'text-ink/75') + '">“' + t.text + '”</blockquote>' +
      '<figcaption class="mt-6 flex items-center gap-3 border-t pt-5 ' + (dark ? 'border-white/10' : 'border-ink/10') + '">' + avatar(t.name) + '<div><p class="text-sm font-semibold ' + (dark ? 'text-white' : 'text-pine') + '">' + t.name + '</p><p class="text-xs ' + (dark ? 'text-pale' : 'text-ink/55') + '">' + t.area + ' · ' + t.tag + '</p></div></figcaption></div></figure>';
  }
  function chamberDetails(c, dark) {
    var row = function (i, t) { return '<li class="flex gap-3">' + ic(i, 'mt-0.5 h-5 w-5 shrink-0 text-mint') + '<span>' + t + '</span></li>'; };
    return '<ul class="space-y-3.5 text-sm ' + (dark ? 'text-pale' : 'text-ink/70') + '">' + row('pin', c.address) + row('calendar', c.daysLabel) + row('clock', c.timeLabel) + row('phone', '<a class="hover:text-mint" href="tel:' + c.phone.replace(/[^+\d]/g, '') + '">' + c.phone + '</a>') + row('info', c.note) + '</ul>';
  }

  /* ---------- Appointment booking (chamber-aware dates and time slots, Asia/Dhaka) ---------- */
  var HOL = window.HOLIDAYS || {}, RULE = window.BOOKING || { lead: 120, window: 60, slot: 30 };
  var STORE = 'nr-bookings';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var isoOf = function (y, m, d) { return y + '-' + pad(m) + '-' + pad(d); };
  var parseIso = function (s) { var a = s.split('-'); return { y: +a[0], m: +a[1], d: +a[2] }; };
  var dowOf = function (s) { var p = parseIso(s); return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay(); };
  function addDays(s, n) { var p = parseIso(s), t = new Date(Date.UTC(p.y, p.m - 1, p.d + n)); return isoOf(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); }
  function dhakaNow() {
    var o = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    return { y: +o.year, m: +o.month, d: +o.day, min: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function todayIso() { var n = dhakaNow(); return isoOf(n.y, n.m, n.d); }
  function minLabel(min) { var h = Math.floor(min / 60), m = min % 60; return ((h + 11) % 12 + 1) + ':' + pad(m) + ' ' + (h >= 12 ? 'PM' : 'AM'); }
  function longDate(s) { var p = parseIso(s); return WDAYS[dowOf(s)] + ', ' + p.d + ' ' + MONTHS[p.m - 1] + ' ' + p.y; }
  function shortDate(s) { var p = parseIso(s); return WDAYS[dowOf(s)].slice(0, 3) + ', ' + p.d + ' ' + MONTHS[p.m - 1].slice(0, 3); }
  function bookedList() { try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (e) { return []; } }
  function saveBooking(k) { try { var b = bookedList(); b.push(k); localStorage.setItem(STORE, JSON.stringify(b)); } catch (e) { /* storage unavailable */ } }
  function seedTaken(k) { var x = 0; for (var i = 0; i < k.length; i++) x += k.charCodeAt(i) * (i + 1); return x % 5 === 0; }

  /* Slots of one chamber on one date. state: free | taken | past */
  function slotsFor(c, s) {
    var n = dhakaNow(), isToday = s === todayIso(), bk = bookedList(), out = [], step = RULE.slot;
    for (var m = c.start * 60; m + step <= c.end * 60; m += step) {
      var lab = minLabel(m), key = c.id + '|' + s + '|' + lab, st = 'free';
      if (isToday && m < n.min + RULE.lead) st = 'past';
      else if (bk.indexOf(key) > -1 || seedTaken(key)) st = 'taken';
      out.push({ label: lab, min: m, state: st, key: key });
    }
    return out;
  }
  /* Why a date can or cannot be booked: past | beyond | closed | holiday | full | open */
  function dayState(c, s) {
    var t = todayIso();
    if (s < t) return 'past';
    if (s > addDays(t, RULE.window)) return 'beyond';
    if (c.days.indexOf(dowOf(s)) < 0) return 'closed';
    if (HOL[s.slice(5)]) return 'holiday';
    return slotsFor(c, s).some(function (x) { return x.state === 'free'; }) ? 'open' : 'full';
  }
  function freeCount(c, s) { return slotsFor(c, s).filter(function (x) { return x.state === 'free'; }).length; }
  function openDates(c, max) {
    var out = [], t = todayIso();
    for (var i = 0; i <= RULE.window && out.length < max; i++) { var s = addDays(t, i); if (dayState(c, s) === 'open') out.push(s); }
    return out;
  }
  function nextAvailable(c) {
    var d = openDates(c, 1)[0]; if (!d) return null;
    var first = slotsFor(c, d).filter(function (x) { return x.state === 'free'; })[0];
    return { iso: d, time: first.label, short: shortDate(d) };
  }

  function sec(n, title, sub) {
    return '<div class="flex items-start gap-3"><span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pine text-sm font-semibold text-mint">' + n + '</span><div><h3 class="font-semibold leading-snug text-pine">' + title + '</h3>' + (sub ? '<p class="text-xs leading-relaxed text-ink/55">' + sub + '</p>' : '') + '</div></div>';
  }
  var BADGE = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold';

  function booking(o) {
    o = o || {};
    var sv = SV.map(function (s) { return '<option value="' + s.id + '">' + s.title + '</option>'; }).join('');
    var chambers = CHS.map(function (c) {
      return '<label class="group/c relative flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/10 bg-mist/60 p-4 transition duration-300 hover:border-sea has-[:checked]:border-sea has-[:checked]:bg-white has-[:checked]:shadow-md has-[:checked]:ring-2 has-[:checked]:ring-sea/25 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sea">' +
        '<input type="radio" name="chamber" value="' + c.id + '" class="sr-only">' +
        '<span aria-hidden="true" class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-ink/25 transition group-has-[:checked]/c:border-sea group-has-[:checked]/c:bg-sea"><span class="h-1.5 w-1.5 rounded-full bg-white opacity-0 transition group-has-[:checked]/c:opacity-100"></span></span>' +
        '<span class="min-w-0 flex-1"><span class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"><span class="font-semibold text-pine">' + c.area + '</span><span class="text-xs font-semibold text-sea">' + bdt(c.fee) + ' <span class="font-normal text-ink/50">new visit</span></span></span>' +
        '<span class="mt-0.5 block text-xs leading-snug text-ink/60">' + c.name + '</span>' +
        '<span class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/70"><span class="inline-flex items-center gap-1.5">' + ic('calendar', 'h-3.5 w-3.5 shrink-0 text-sea') + c.daysLabel + '</span><span class="inline-flex items-center gap-1.5">' + ic('clock', 'h-3.5 w-3.5 shrink-0 text-sea') + c.timeLabel + '</span></span></span></label>';
    }).join('');
    var visit = [['new', 'New patient'], ['follow', 'Follow-up (within 14 days)']].map(function (v, i) {
      return '<label class="flex flex-1 cursor-pointer items-center justify-center rounded-xl border border-ink/10 bg-mist/70 px-3 py-3 text-center text-sm font-medium text-ink/70 transition has-[:checked]:border-sea has-[:checked]:bg-sea has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sea"><input type="radio" name="visit" value="' + v[0] + '" class="sr-only"' + (i ? '' : ' checked') + '>' + v[1] + '</label>';
    }).join('');
    var sumCell = function (k, l) { return '<div class="bg-mist p-3.5"><dt class="text-[11px] font-semibold uppercase tracking-[.12em] text-ink/45">' + l + '</dt><dd data-sum="' + k + '" class="mt-1 text-sm font-semibold text-pine">—</dd></div>'; };

    return '<div><form data-booking novalidate class="space-y-8" aria-label="Appointment request form">' +
      /* 1 chamber */
      '<fieldset class="space-y-4"><legend class="sr-only">Chamber</legend>' + sec(1, 'Choose a chamber', 'Dates and times shown next depend on that chamber’s schedule.') +
      '<div class="grid gap-3">' + chambers + '</div><p data-err="chamber" class="hidden text-xs font-medium text-red-600" role="alert"></p></fieldset>' +
      /* 2 service + visit */
      '<div class="space-y-4">' + sec(2, 'What do you need?', 'Pick the service and the kind of visit.') +
      select({ id: 'service', label: 'Service', opts: '<option value="">Select a service</option>' + sv }) +
      '<fieldset><legend class="mb-2 text-sm font-semibold text-pine">Visit type</legend><div class="flex flex-col gap-3 sm:flex-row">' + visit + '</div></fieldset></div>' +
      /* 3 date */
      '<div class="space-y-4">' + sec(3, 'Pick a date', 'Only days when the chamber is open can be selected.') +
      '<div data-info class="hidden rounded-xl bg-mist/70 px-4 py-3 text-xs leading-relaxed text-ink/60"></div>' +
      '<div data-chips class="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"></div>' +
      '<div data-cal></div><input type="hidden" name="date"><p data-err="date" class="hidden text-xs font-medium text-red-600" role="alert"></p></div>' +
      /* 4 time */
      '<div class="space-y-4">' + sec(4, 'Pick a time', 'Slots are ' + RULE.slot + ' minutes. Same-day bookings close ' + (RULE.lead / 60) + ' hours before the slot.') +
      '<div data-slots aria-live="polite"></div><input type="hidden" name="slot"><p data-err="slot" class="hidden text-xs font-medium text-red-600" role="alert"></p></div>' +
      /* 5 details */
      '<div class="space-y-4">' + sec(5, 'Your details', 'So our team can confirm your appointment.') +
      '<div class="grid gap-4 sm:grid-cols-2">' + field({ id: 'name', label: 'Full name', ph: 'e.g. Farhana Akter', ac: 'name' }) + field({ id: 'phone', label: 'Mobile number', ph: '01XXXXXXXXX', type: 'tel', ac: 'tel' }) + '</div>' +
      (o.note ? field({ id: 'email', label: 'Email', req: false, ph: 'you@example.com', type: 'email', ac: 'email' }) + textarea({ id: 'notes', label: 'Brief description of your concern', req: false, rows: 3, ph: 'Symptoms, duration or reports you plan to bring' }) : '') + '</div>' +
      /* summary + submit */
      '<div class="space-y-4 border-t border-ink/10 pt-6"><dl aria-live="polite" class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-4">' + sumCell('chamber', 'Chamber') + sumCell('date', 'Date') + sumCell('time', 'Time') + sumCell('fee', 'Fee (pay at chamber)') + '</dl>' +
      '<button type="submit" class="' + BTN.mint + ' w-full !py-4">Request appointment ' + ic('arrow', 'h-4 w-4') + '</button>' +
      '<p class="text-center text-xs text-ink/50">Our team confirms by phone within two hours (9 AM – 9 PM). No advance payment required.</p></div></form><div data-success hidden></div></div>';
  }

  function bindBooking(f) {
    f.dataset.bv = 1;
    var st = { chamber: '', date: '', slot: null, y: 0, m: 0 };
    var chips = $('[data-chips]', f), cal = $('[data-cal]', f), slotsBox = $('[data-slots]', f), info = $('[data-info]', f);
    var hDate = f.elements.date, hSlot = f.elements.slot;
    var cur = function () { return chamber(st.chamber); };
    var fail = function (k, msg) { var e = $('[data-err="' + k + '"]', f); if (!e) return; e.textContent = msg || ''; e.classList.toggle('hidden', !msg); };
    var note = function (html, cls) { return '<p class="rounded-xl ' + (cls || 'bg-mist/70 text-ink/60') + ' px-4 py-3.5 text-xs leading-relaxed">' + html + '</p>'; };
    var limits = function () { var t = parseIso(todayIso()), e = parseIso(addDays(todayIso(), RULE.window)); return { a: t.y * 12 + t.m - 1, b: e.y * 12 + e.m - 1 }; };

    function renderInfo() {
      var c = cur();
      info.classList.toggle('hidden', !c);
      info.innerHTML = c ? '<span class="font-semibold text-pine">' + c.area + '</span> sees patients <span class="font-semibold text-pine">' + c.daysLabel + '</span>, ' + c.timeLabel + '. Closed on national holidays. Bookings open up to ' + RULE.window + ' days ahead.' : 'Select a chamber to see its available dates.';
    }
    function renderChips() {
      var c = cur();
      if (!c) { chips.innerHTML = ''; return; }
      var ds = openDates(c, 8);
      chips.innerHTML = ds.length ? '<span class="shrink-0 self-center pr-1 text-xs font-semibold text-ink/50">Next available</span>' + ds.map(function (d) {
        var p = parseIso(d), on = d === st.date;
        return '<button type="button" data-chip="' + d + '" aria-pressed="' + on + '" class="shrink-0 snap-start rounded-xl border px-3.5 py-2 text-center transition aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white border-ink/10 bg-white text-pine hover:border-sea"><span class="block text-[11px] font-semibold uppercase tracking-wide opacity-70">' + WDAYS[dowOf(d)].slice(0, 3) + '</span><span class="block text-sm font-semibold">' + p.d + ' ' + MONTHS[p.m - 1].slice(0, 3) + '</span></button>';
      }).join('') : '';
    }
    function renderCal() {
      var c = cur();
      if (!c) { cal.innerHTML = note('Choose a chamber above and the calendar will show only the days it is open.'); return; }
      var L = limits(), idx = st.y * 12 + st.m - 1, first = new Date(Date.UTC(st.y, st.m - 1, 1)).getUTCDay(), dim = new Date(Date.UTC(st.y, st.m, 0)).getUTCDate(), t = todayIso();
      var head = WDAYS.map(function (w, i) { var open = c.days.indexOf(i) > -1; return '<span class="py-1 text-center text-[11px] font-semibold uppercase tracking-wide ' + (open ? 'text-sea' : 'text-ink/30') + '" title="' + w + (open ? ' · open' : ' · closed') + '"><span aria-hidden="true">' + w.slice(0, 3) + '</span><span class="sr-only">' + w + '</span></span>'; }).join('');
      var cells = '';
      for (var i = 0; i < first; i++) cells += '<span></span>';
      for (var d = 1; d <= dim; d++) {
        var s = isoOf(st.y, st.m, d), state = dayState(c, s), ok = state === 'open', sel = s === st.date, cls, lab = longDate(s);
        if (sel) cls = 'bg-pine text-white shadow-md';
        else if (ok) cls = 'bg-mint/25 text-pine hover:bg-mint';
        else if (state === 'full') cls = 'bg-ink/5 text-ink/35';
        else cls = 'text-ink/25';
        var why = ok ? freeCount(c, s) + ' slots available' : ({ past: 'date has passed', beyond: 'not open for booking yet', closed: 'chamber is closed', holiday: 'closed for ' + (HOL[s.slice(5)] || 'holiday'), full: 'fully booked' })[state];
        cells += '<button type="button" data-day="' + s + '"' + (ok ? '' : ' disabled') + ' aria-pressed="' + sel + '" aria-label="' + lab + ', ' + why + '" title="' + why + '" class="relative grid aspect-square min-h-10 place-items-center rounded-xl text-sm font-semibold transition ' + cls + (s === t && !sel ? ' ring-1 ring-sea' : '') + (ok ? '' : ' cursor-not-allowed') + '">' + d + (state === 'holiday' ? '<span aria-hidden="true" class="absolute bottom-1 h-1 w-1 rounded-full bg-gold"></span>' : '') + '</button>';
      }
      cal.innerHTML = '<div class="rounded-2xl border border-ink/10 bg-white p-3 sm:p-5"><div class="mb-3 flex items-center justify-between"><button type="button" data-nav="-1" aria-label="Previous month"' + (idx <= L.a ? ' disabled' : '') + ' class="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-pine transition hover:border-sea hover:bg-sea hover:text-white disabled:pointer-events-none disabled:opacity-30">' + ic('left', 'h-4 w-4') + '</button>' +
        '<p class="font-display text-lg font-semibold text-pine" aria-live="polite">' + MONTHS[st.m - 1] + ' ' + st.y + '</p>' +
        '<button type="button" data-nav="1" aria-label="Next month"' + (idx >= L.b ? ' disabled' : '') + ' class="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-pine transition hover:border-sea hover:bg-sea hover:text-white disabled:pointer-events-none disabled:opacity-30">' + ic('right', 'h-4 w-4') + '</button></div>' +
        '<div class="grid grid-cols-7 gap-1">' + head + cells + '</div>' +
        '<ul class="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-ink/10 pt-3 text-[11px] text-ink/55"><li class="flex items-center gap-1.5"><span class="h-3 w-3 rounded bg-mint/40"></span>Available</li><li class="flex items-center gap-1.5"><span class="h-3 w-3 rounded bg-ink/10"></span>Fully booked</li><li class="flex items-center gap-1.5"><span class="h-3 w-3 rounded bg-pine"></span>Selected</li><li class="flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full bg-gold"></span>Holiday</li><li class="flex items-center gap-1.5 text-ink/40">Greyed days are closed</li></ul></div>';
    }
    function renderSlots() {
      var c = cur();
      if (!c) { slotsBox.innerHTML = note('Select a chamber and a date to see open time slots.'); return; }
      if (!st.date) { slotsBox.innerHTML = note('Select a date to see open time slots at ' + c.area + '.'); return; }
      var list = slotsFor(c, st.date), free = list.filter(function (x) { return x.state === 'free'; }).length, groups = {};
      list.forEach(function (x) { var g = x.min < 720 ? 'Morning' : (x.min < 1020 ? 'Afternoon' : 'Evening'); (groups[g] = groups[g] || []).push(x); });
      var html = '<p class="mb-3 text-sm text-ink/65"><strong class="font-semibold text-pine">' + free + ' of ' + list.length + '</strong> slots open on ' + longDate(st.date) + '</p><div role="radiogroup" aria-label="Available times" class="space-y-4">';
      ['Morning', 'Afternoon', 'Evening'].forEach(function (g) {
        if (!groups[g]) return;
        html += '<div><p class="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-ink/45">' + ic(g === 'Evening' ? 'moon' : 'sun', 'h-3.5 w-3.5') + g + '</p><div class="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">' + groups[g].map(function (x) {
          var off = x.state !== 'free', on = st.slot && st.slot.label === x.label;
          return '<button type="button" role="radio" data-slot="' + x.label + '" aria-checked="' + !!on + '"' + (off ? ' disabled' : '') + ' title="' + (x.state === 'taken' ? 'Already booked' : x.state === 'past' ? 'Too soon to book' : 'Available') + '" class="rounded-xl border px-2 py-3 text-sm font-semibold transition ' + (off ? 'cursor-not-allowed border-ink/5 bg-ink/5 text-ink/30 line-through' : 'border-ink/10 bg-mist/70 text-ink/75 hover:border-sea hover:bg-white aria-checked:border-sea aria-checked:bg-sea aria-checked:text-white') + '">' + x.label + '</button>';
        }).join('') + '</div></div>';
      });
      slotsBox.innerHTML = html + '</div>';
    }
    function renderSummary() {
      var c = cur(), follow = f.elements.visit.value === 'follow', set = function (k, v) { var e = $('[data-sum="' + k + '"]', f); if (e) { e.textContent = v || '—'; e.classList.toggle('text-ink/35', !v); e.classList.toggle('text-pine', !!v); } };
      set('chamber', c ? c.area : ''); set('date', st.date ? shortDate(st.date) : ''); set('time', st.slot ? st.slot.label : ''); set('fee', c ? bdt(follow ? c.follow : c.fee) : '');
    }
    function renderAll() { renderInfo(); renderChips(); renderCal(); renderSlots(); renderSummary(); }

    function selectDate(s, keepSlot) {
      st.date = s; hDate.value = s || ''; if (!keepSlot) { st.slot = null; hSlot.value = ''; }
      if (s) { var p = parseIso(s); st.y = p.y; st.m = p.m; fail('date', ''); }
      renderChips(); renderCal(); renderSlots(); renderSummary();
    }
    function selectChamber(id) {
      st.chamber = id; var c = cur();
      if (st.date && c && dayState(c, st.date) !== 'open') { st.date = ''; hDate.value = ''; }
      st.slot = null; hSlot.value = '';
      var d = st.date || (c && openDates(c, 1)[0]) || todayIso(), p = parseIso(d); st.y = p.y; st.m = p.m;
      fail('chamber', ''); renderAll();
    }

    f.addEventListener('change', function (e) {
      if (e.target.name === 'chamber') selectChamber(e.target.value);
      if (e.target.name === 'visit') renderSummary();
      if (e.target.name === 'service') fail('service', '');
    });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('[data-chip],[data-day],[data-nav],[data-slot]'); if (!b || b.disabled) return;
      if (b.dataset.chip) { selectDate(b.dataset.chip); }
      else if (b.dataset.day) { selectDate(b.dataset.day); }
      else if (b.dataset.nav) {
        var L = limits(), i = st.y * 12 + st.m - 1 + (+b.dataset.nav); if (i < L.a || i > L.b) return;
        st.y = Math.floor(i / 12); st.m = i % 12 + 1; renderCal();
      } else if (b.dataset.slot) {
        var s = slotsFor(cur(), st.date).filter(function (x) { return x.label === b.dataset.slot; })[0];
        if (!s || s.state !== 'free') return; st.slot = s; hSlot.value = s.label; fail('slot', ''); renderSlots(); renderSummary();
      }
    });

    /* Prefill from the URL (links from the hero, chambers page and service pages) */
    var pc = q('chamber'), ps = q('service'), pdt = q('date'), pt = q('time'), pv = q('visit');
    if (ps && f.elements.service) f.elements.service.value = SV.some(function (x) { return x.id === ps; }) ? ps : '';
    if (pv === 'follow') f.querySelector('input[name="visit"][value="follow"]').checked = true;
    if (pc && chamber(pc)) { f.querySelector('input[name="chamber"][value="' + pc + '"]').checked = true; selectChamber(pc);
      if (pdt && /^\d{4}-\d{2}-\d{2}$/.test(pdt) && dayState(cur(), pdt) === 'open') {
        selectDate(pdt);
        var m = pt && slotsFor(cur(), pdt).filter(function (x) { return x.label === pt && x.state === 'free'; })[0];
        if (m) { st.slot = m; hSlot.value = m.label; renderSlots(); renderSummary(); }
      }
    } else { var n = dhakaNow(); st.y = n.y; st.m = n.m; renderAll(); }

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = validate(f, { name: RULES.name, phone: RULES.phone, service: RULES.req('Please choose a service.') }), first = null;
      var bad = function (k, msg, el) { ok = false; fail(k, msg); if (!first) first = el; };
      if (!st.slot) bad('slot', st.date ? 'Please pick an available time.' : 'Please pick a date and time.', slotsBox);
      if (!st.date) bad('date', 'Please choose an available date.', cal);
      if (!st.chamber) bad('chamber', 'Please choose a chamber.', f.querySelector('input[name="chamber"]').closest('fieldset'));
      if (first) first.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      if (!ok) return;
      var c = cur(), s = service(f.elements.service.value), ref = 'NR-' + String(Date.now()).slice(-6), nm = f.elements.name.value.trim();
      var follow = f.elements.visit.value === 'follow', slot = st.slot, date = st.date;
      saveBooking(slot.key);
      var wa = 'Assalamu alaikum, I requested an appointment (Ref ' + ref + ') for ' + s.title + ' at ' + c.name + ', ' + c.area + ' on ' + fmtDate(date) + ' at ' + slot.label + '. Name: ' + nm + ', Phone: ' + f.elements.phone.value.trim() + '.';
      /* .ics (Dhaka is UTC+6, no daylight saving) */
      var dp = parseIso(date), z = function (mins) { var t = new Date(Date.UTC(dp.y, dp.m - 1, dp.d, 0, mins - 360)); return t.getUTCFullYear() + pad(t.getUTCMonth() + 1) + pad(t.getUTCDate()) + 'T' + pad(t.getUTCHours()) + pad(t.getUTCMinutes()) + '00Z'; };
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dr Nabila Rahman//Appointments//EN', 'BEGIN:VEVENT', 'UID:' + ref + '@drnabilarahman.com', 'DTSTAMP:' + z(dhakaNow().min), 'DTSTART:' + z(slot.min), 'DTEND:' + z(slot.min + RULE.slot), 'SUMMARY:Appointment with ' + S.name + ' (' + ref + ')', 'LOCATION:' + c.name + '\\, ' + c.address, 'DESCRIPTION:' + s.title + '. Please arrive 10 minutes early and bring previous reports.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var box = $('[data-success]', f.parentNode);
      box.innerHTML = '<div class="animate-pop text-center"><span class="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint/25 text-sea">' + ic('check', 'h-10 w-10') + '</span>' +
        '<h3 class="mt-5 font-display text-2xl font-semibold text-pine">Request received, ' + esc(nm.split(' ')[0]) + '</h3><p class="mt-2 text-sm text-ink/65">Reference <strong class="text-pine">' + ref + '</strong>. Our team will call you shortly to confirm your slot.</p>' +
        '<dl class="mt-6 divide-y divide-ink/10 rounded-2xl bg-mist/70 text-left text-sm">' + [['Service', s.title], ['Chamber', c.name + ', ' + c.area], ['Date & time', longDate(date) + ', ' + slot.label], ['Consultation fee', bdt(follow ? c.follow : c.fee)]].map(function (r) { return '<div class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4"><dt class="text-ink/55">' + r[0] + '</dt><dd class="font-semibold text-pine sm:text-right">' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '<div class="mt-6 grid gap-3 sm:grid-cols-2"><a target="_blank" rel="noopener noreferrer" href="https://wa.me/' + S.wa + '?text=' + encodeURIComponent(wa) + '" class="' + BTN.dark + '">' + ic('whatsapp', 'h-4 w-4') + 'Confirm on WhatsApp</a><a download="appointment-' + ref + '.ics" href="data:text/calendar;charset=utf-8,' + encodeURIComponent(ics) + '" class="' + BTN.outline + '">' + ic('download', 'h-4 w-4') + 'Add to calendar</a></div>' +
        '<button type="button" data-again class="mt-4 text-sm font-semibold text-sea hover:underline">Make another request</button></div>';
      f.hidden = true; box.hidden = false; box.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); toast('Appointment request submitted');
      $('[data-again]', box).addEventListener('click', function () { f.reset(); st.date = ''; st.slot = null; st.chamber = ''; hDate.value = ''; hSlot.value = ''; var n = dhakaNow(); st.y = n.y; st.m = n.m; renderAll(); box.hidden = true; f.hidden = false; });
    });
  }

  /* ---------- Public API ---------- */
  window.UI = {
    $: $, $$: $$, ic: ic, esc: esc, bdt: bdt, q: q, fmtDate: fmtDate, stars: stars, avatar: avatar, chamber: chamber, service: service, mapEmbed: mapEmbed, toast: toast,
    BTN: BTN, INPUT: INPUT, field: field, select: select, textarea: textarea, validate: validate, RULES: RULES, err: err,
    heading: heading, hero: hero, serviceCard: serviceCard, postCard: postCard, testimonialCard: testimonialCard, chamberDetails: chamberDetails, faqList: faqList, booking: booking, logo: logo, reduce: reduce, nextAvailable: nextAvailable, longDate: longDate, shortDate: shortDate,
    mount: function (html) { $('#main').innerHTML = html; activate(); },
    activate: activate
  };

  renderHeader(); renderFooter(); bindDrawer();
  $('#toTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
})();
