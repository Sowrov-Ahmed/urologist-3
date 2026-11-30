/* Home page: editorial split hero with live "next available" strip, about, services, chambers explorer,
   appointment, testimonials carousel, blog and FAQs. */
(function () {
  var U = UI, ic = U.ic, S = SITE, SV = SERVICES, CH = CHAMBERS;
  /* ---------- Hero: split editorial layout ---------- */
  var DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function dayText(c) {
    var d = c.days.slice().sort(function (a, b) { return a - b; });
    var run = d.every(function (x, i) { return i === 0 || x === d[i - 1] + 1; });
    return d.length > 2 && run ? DN[d[0]] + ' – ' + DN[d[d.length - 1]] : d.map(function (x) { return DN[x]; }).join(' · ');
  }
  var nextTiles = CH.map(function (c) {
    var n = U.nextAvailable(c);
    var href = 'appointment.html?chamber=' + c.id + (n ? '&date=' + n.iso + '&time=' + encodeURIComponent(n.time) : '');
    return '<li><a href="' + href + '" class="group flex items-center justify-between gap-4 px-5 py-5 transition duration-300 hover:bg-white/[.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-mint sm:px-6">' +
      '<span class="min-w-0"><span class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.16em] text-mint"><span class="h-1.5 w-1.5 rounded-full bg-mint"></span>' + c.area + '</span>' +
      '<span class="mt-1.5 block font-display text-xl font-semibold leading-snug text-white">' + (n ? n.short : 'Call to book') + '</span>' +
      '<span class="mt-0.5 block text-sm text-pale">' + (n ? n.time : '') + '</span><span class="mt-1 block text-xs text-pale/70">Sees patients ' + dayText(c) + '</span></span>' +
      '<span class="hidden h-11 w-11 shrink-0 place-items-center xl:grid rounded-full border border-white/20 text-white transition duration-300 group-hover:border-mint group-hover:bg-mint group-hover:text-ink">' + ic('arrow', 'h-4 w-4') + '</span></a></li>';
  }).join('');

  var hero =
    '<section class="relative isolate overflow-hidden bg-ink text-white" aria-label="Introduction">' +
    '<div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(62,157,140,.22),transparent_70%),radial-gradient(40%_50%_at_60%_0%,rgba(216,181,109,.08),transparent_70%)]"></div>' +
    '<div class="relative flex flex-col lg:block">' +
    /* photograph: stacked on phones/tablets, full-bleed diagonal panel on desktop */
    '<figure class="relative mt-12 aspect-[4/5] w-[calc(100%-2.5rem)] max-w-md shrink-0 self-center overflow-hidden rounded-[2rem] bg-forest shadow-2xl shadow-black/40 md:max-w-lg lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-1/2 lg:max-w-none lg:self-auto lg:rounded-none lg:shadow-none lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)] max-lg:order-2 max-lg:mb-14">' +
    '<div data-parallax=".05" class="absolute inset-x-0 -top-[6%] h-[112%]">' + IMG.tag('doctorStanding', { cls: 'h-full w-full object-cover', pos: '50% 12%', eager: 1 }) + '</div>' +
    '<div aria-hidden="true" class="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,26,27,.85),rgba(4,26,27,0)_45%),linear-gradient(to_bottom,rgba(4,26,27,.7),rgba(4,26,27,0)_22%),linear-gradient(to_right,rgba(4,26,27,.55),rgba(4,26,27,0)_35%)]"></div>' +
    '<figcaption class="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-ink/55 px-5 py-4 backdrop-blur-xl sm:inset-x-6 sm:bottom-6 lg:left-[22%] lg:right-8 lg:bottom-10"><span class="min-w-0"><span class="block truncate font-display text-lg font-semibold">' + S.name + '</span><span class="block text-xs text-mint">Consultant Urologist &amp; Laparoscopic Surgeon</span></span>' +
    '<span class="hidden shrink-0 text-right sm:block"><span class="flex items-center justify-end gap-1.5 text-sm font-semibold">' + ic('star', 'h-4 w-4 text-gold') + S.stats.rating + '</span><span class="block text-[11px] text-pale">1,200+ reviews</span></span></figcaption></figure>' +
    '<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 lg:block"><line x1="16" y1="0" x2="0" y2="100" stroke="#D8B56D" stroke-opacity=".7" stroke-width="1.25" vector-effect="non-scaling-stroke"/></svg>' +
    /* copy */
    '<div class="relative mx-auto flex w-full max-w-7xl flex-col px-5 pt-32 max-lg:order-1 lg:min-h-[46rem] lg:justify-center lg:px-8 lg:pb-20 lg:pt-40">' +
    '<div class="lg:max-w-[34rem] xl:max-w-[38rem]"><div>' +
    '<p class="flex animate-rise items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-gold"><span class="h-px w-10 bg-gold"></span>Urology · Dhaka &amp; Chattogram</p>' +
    '<h1 class="mt-6 animate-rise text-balance font-display text-[2.6rem] font-semibold leading-[1.03] [animation-delay:100ms] sm:text-6xl xl:text-[4.5rem]">Urology care that begins with <span class="italic text-mint">listening.</span></h1>' +
    '<p class="mt-6 max-w-lg animate-rise text-base leading-relaxed text-pale [animation-delay:220ms] sm:text-lg">' + S.short + ' treats kidney stones, prostate and bladder conditions with laser and keyhole techniques, and explains every option before you decide.</p>' +
    '<div class="mt-8 flex animate-rise flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:340ms]"><a href="appointment.html" class="' + U.BTN.mint + '">Book a consultation ' + ic('arrow', 'h-4 w-4') + '</a>' +
    '<a href="about.html" class="group inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-mint"><span class="border-b border-white/30 pb-0.5 transition group-hover:border-mint">Meet Dr. Nabila</span>' + ic('arrow', 'h-4 w-4 transition group-hover:translate-x-1') + '</a></div>' +
    '<dl class="mt-10 grid animate-rise grid-cols-1 gap-y-4 border-t border-white/10 pt-6 text-sm [animation-delay:460ms] sm:grid-cols-3 sm:gap-x-6">' +
    [['Trained', 'MBBS · MS Urology'], ['Fellowship', 'Endourology, Singapore'], ['Registered', S.reg]].map(function (r) { return '<div><dt class="text-[11px] font-semibold uppercase tracking-[.16em] text-mint">' + r[0] + '</dt><dd class="mt-1 text-pale">' + r[1] + '</dd></div>'; }).join('') + '</dl></div></div></div></div>' +
    /* live availability */
    '<div class="relative border-t border-white/10 bg-ink/70 backdrop-blur"><div class="mx-auto grid max-w-7xl lg:grid-cols-[14rem_1fr] lg:px-8">' +
    '<div class="flex items-center gap-3 border-b border-white/10 px-5 py-4 lg:border-b-0 lg:border-r lg:px-0 lg:py-0 lg:pr-6"><span class="relative flex h-2.5 w-2.5 shrink-0"><span class="absolute inset-0 animate-pulse-ring rounded-full bg-mint"></span><span class="relative h-2.5 w-2.5 rounded-full bg-mint"></span></span><div><p class="text-sm font-semibold">Next available</p><p class="text-xs text-pale">Updated live from each chamber’s schedule</p></div></div>' +
    '<ul class="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">' + nextTiles + '</ul></div></div></section>';

  var marquee = (function () {
    var items = S.memberships.map(function (m) { return '<li class="flex items-center gap-3 whitespace-nowrap px-8 text-sm font-medium text-white/90">' + ic('award', 'h-5 w-5 text-mint') + m + '</li>'; }).join('');
    return '<section aria-label="Memberships and registrations" class="overflow-hidden border-y border-white/10 bg-forest py-5"><div class="flex w-max animate-marquee hover:[animation-play-state:paused]"><ul class="flex">' + items + '</ul><ul class="flex" aria-hidden="true">' + items + '</ul></div></section>';
  })();

  var about =
    '<section id="about" class="relative overflow-hidden bg-cream py-20 lg:py-28"><div aria-hidden="true" data-parallax=".1" class="absolute -right-32 top-10 h-96 w-96 rounded-full border-[40px] border-mint/15"></div>' +
    '<div class="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">' +
    '<div class="relative mx-auto w-full max-w-md lg:max-w-none" data-reveal="right"><div class="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest shadow-2xl shadow-forest/20"><div data-parallax=".08" class="absolute inset-x-0 -top-[10%] h-[120%]">' + IMG.tag('doctorPortrait', { cls: 'h-full w-full object-cover' }) + '</div></div>' +
    '<div aria-hidden="true" class="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-[2rem] border-2 border-gold/50"></div>' +
    '<div class="absolute -right-3 bottom-10 animate-float rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink/5 sm:-right-8"><div class="flex items-center gap-3"><span class="grid h-11 w-11 place-items-center rounded-xl bg-mint/25 text-sea">' + ic('award', 'h-6 w-6') + '</span><div><p class="text-sm font-semibold text-pine">Fellowship-trained</p><p class="text-xs text-ink/55">Endourology, Singapore</p></div></div></div></div>' +
    '<div>' + U.heading({ eyebrow: 'About the doctor', title: 'Meet Dr. Nabila Rahman' }) +
    '<p class="mt-6 text-base leading-relaxed text-ink/70" data-reveal>Dr. Nabila is a consultant urologist and laparoscopic surgeon with 14 years of experience, an Associate Professor of Urology, and a fellow in endourology and laser surgery.</p>' +
    '<ul class="mt-6 space-y-3" data-reveal data-delay="100">' + ['Clear explanations of every diagnosis and option', 'Least invasive treatment, laser and keyhole first', 'Personal follow-up until you are fully recovered'].map(function (t) { return '<li class="flex items-start gap-3 text-sm font-medium text-pine"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/30 text-sea">' + ic('check', 'h-3.5 w-3.5') + '</span>' + t + '</li>'; }).join('') + '</ul>' +
    '<dl class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" data-reveal data-delay="200">' + [[14, '+', 'Years of practice', 0], [12000, '+', 'Patients treated', 0], [3200, '+', 'Stone procedures', 0], [4.9, '', 'Patient rating', 1]].map(function (s) { return '<div class="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-ink/5"><dt class="sr-only">' + s[2] + '</dt><dd class="font-display text-3xl font-semibold text-pine" data-count="' + s[0] + '" data-suffix="' + s[1] + '" data-dec="' + s[3] + '">' + s[0] + s[1] + '</dd><p class="mt-1 text-xs text-ink/55">' + s[2] + '</p></div>'; }).join('') + '</dl>' +
    '<div class="mt-9 flex flex-wrap gap-3" data-reveal data-delay="300"><a href="about.html" class="' + U.BTN.dark + '">Full profile ' + ic('arrow', 'h-4 w-4') + '</a><a href="appointment.html" class="' + U.BTN.outline + '">Book a visit</a></div></div></div></section>';

  var services =
    '<section id="services" class="bg-white py-20 lg:py-28"><div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">' +
    U.heading({ eyebrow: 'Services', title: 'Specialist care for every urological need', sub: 'Modern diagnostics and minimally invasive treatment, tailored to you.' }) +
    '<a href="services.html" class="' + U.BTN.outline + '" data-reveal>All services ' + ic('arrow', 'h-4 w-4') + '</a></div>' +
    '<div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">' + SV.slice(0, 4).map(function (x, i) { var h = U.serviceCard(x, i); return i === 3 ? h.replace('class="h-full"', 'class="h-full lg:hidden"') : h; }).join('') + '</div></div></section>';

  function chPanel(c) {
    return '<div class="grid h-full gap-0 lg:grid-cols-5"><div class="p-6 sm:p-8 lg:col-span-2"><p class="text-xs font-semibold uppercase tracking-[.16em] text-mint">' + c.area + '</p><h3 class="mt-2 font-display text-2xl font-semibold text-white">' + c.name + '</h3><div class="mt-6">' + U.chamberDetails(c, true) + '</div>' +
      '<div class="mt-6 flex gap-3 text-xs"><span class="rounded-full bg-mint/15 px-3 py-1.5 font-semibold text-mint">New visit ' + U.bdt(c.fee) + '</span><span class="rounded-full bg-white/10 px-3 py-1.5 font-semibold text-pale">Follow-up ' + U.bdt(c.follow) + '</span></div>' +
      '<a href="appointment.html?chamber=' + c.id + '" class="' + U.BTN.mint + ' mt-7">Book at ' + c.area + ' ' + ic('arrow', 'h-4 w-4') + '</a></div>' +
      '<div class="min-h-72 overflow-hidden bg-forest lg:col-span-3 lg:min-h-full">' + U.mapEmbed(c.mapQ, 'h-full min-h-72 w-full') + '</div></div>';
  }
  var chambers =
    '<section id="chambers" class="relative isolate overflow-hidden bg-pine py-20 text-white lg:py-28"><div aria-hidden="true" data-parallax="-.12" class="absolute -left-40 top-20 -z-10 h-[30rem] w-[30rem] animate-spin-slow rounded-full border border-dashed border-mint/20"></div><div aria-hidden="true" data-parallax=".1" class="absolute -right-20 bottom-0 -z-10 h-72 w-72 animate-blob rounded-full bg-sea/20 blur-3xl"></div>' +
    '<div class="mx-auto max-w-7xl px-5 lg:px-8">' + U.heading({ eyebrow: 'Chambers', title: 'Consult at a chamber near you', sub: 'Three locations across Dhaka and Chattogram, with evening and morning sessions.', dark: true }) +
    '<div class="mt-12 grid gap-6 lg:grid-cols-12"><div role="tablist" aria-label="Chambers" class="grid gap-3 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1" data-reveal="right">' + CH.map(function (c, i) {
      return '<button role="tab" type="button" data-ch="' + c.id + '" aria-selected="' + (i === 0) + '" class="group rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition duration-300 hover:border-mint/50 aria-selected:border-mint aria-selected:bg-mint aria-selected:text-ink"><span class="flex items-center justify-between"><span class="font-display text-lg font-semibold">' + c.area + '</span>' + ic('arrow', 'h-4 w-4 transition group-hover:translate-x-1') + '</span><span class="mt-1 block text-xs opacity-70">' + c.daysLabel + '</span><span class="block text-xs opacity-70">' + c.timeLabel + '</span></button>';
    }).join('') + '</div><div id="chPanel" role="tabpanel" class="overflow-hidden rounded-3xl border border-white/10 bg-white/[.06] backdrop-blur lg:col-span-9" data-reveal>' + chPanel(CH[0]) + '</div></div></div></section>';

  var appointment =
    '<section id="appointment" class="relative overflow-hidden bg-mist py-20 lg:py-28"><div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="relative grid overflow-hidden rounded-[2.5rem] bg-pine shadow-2xl shadow-forest/25 lg:grid-cols-12" data-reveal="zoom">' +
    '<div aria-hidden="true" class="absolute inset-0 overflow-hidden"><div data-parallax=".12" class="absolute inset-x-0 -top-[20%] h-[140%]">' + IMG.tag('consult', { cls: 'h-full w-full object-cover opacity-30' , alt: '' }) + '</div><div class="absolute inset-0 bg-gradient-to-r from-pine via-pine/90 to-pine/60"></div></div>' +
    '<div class="relative p-8 text-white sm:p-12 lg:col-span-5 lg:p-14"><span class="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-mint"><span class="h-1.5 w-1.5 rounded-full bg-mint"></span>Appointment</span>' +
    '<h2 class="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">Book your visit in under a minute</h2><p class="mt-4 text-pale">Pick a chamber, date and time. We confirm by phone.</p>' +
    '<ol class="mt-8 space-y-5">' + [['Choose your slot', 'See live availability for each chamber'], ['We call to confirm', 'Within two hours, 9 AM – 9 PM'], ['Visit the chamber', 'Bring previous reports and prescriptions']].map(function (s, i) { return '<li class="flex gap-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint font-semibold text-ink">' + (i + 1) + '</span><div><p class="font-semibold">' + s[0] + '</p><p class="text-sm text-pale">' + s[1] + '</p></div></li>'; }).join('') + '</ol>' +
    '<div class="mt-9 flex flex-wrap gap-4 text-sm"><a href="tel:' + S.tel + '" class="inline-flex items-center gap-2 font-semibold text-mint hover:text-white">' + ic('phone', 'h-4 w-4') + S.phone + '</a><a target="_blank" rel="noopener noreferrer" href="https://wa.me/' + S.wa + '" class="inline-flex items-center gap-2 font-semibold text-mint hover:text-white">' + ic('whatsapp', 'h-4 w-4') + 'WhatsApp</a></div></div>' +
    '<div class="relative p-4 sm:p-8 lg:col-span-7 lg:p-10"><div class="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">' + U.booking() + '</div></div></div></div></section>';

  var testimonials =
    '<section id="testimonials" class="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28"><div aria-hidden="true" data-parallax=".12" class="absolute -right-24 top-0 -z-10 h-96 w-96 rounded-full bg-mint/10 blur-3xl"></div>' +
    '<div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">' + U.heading({ eyebrow: 'Testimonials', title: 'What patients say', dark: true }) +
    '<div class="flex flex-wrap items-center gap-3" data-reveal><a href="testimonials.html" class="mr-2 text-sm font-semibold text-mint hover:text-white">Read all reviews</a><button type="button" id="tPrev" aria-label="Previous reviews" class="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-mint hover:bg-mint hover:text-ink">' + ic('left', 'h-5 w-5') + '</button><button type="button" id="tNext" aria-label="Next reviews" class="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-mint hover:bg-mint hover:text-ink">' + ic('right', 'h-5 w-5') + '</button></div></div>' +
    '<div id="tScroll" tabindex="0" aria-label="Patient reviews" class="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none]">' + TESTIMONIALS.map(function (t, i) { return '<div class="w-[88%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">' + U.testimonialCard(t, true, i) + '</div>'; }).join('') + '</div></div></section>';

  var blog =
    '<section id="blog" class="bg-white py-20 lg:py-28"><div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">' + U.heading({ eyebrow: 'Health articles', title: 'Advice you can trust', sub: 'Short, practical reads from the clinic.' }) +
    '<a href="blog.html" class="' + U.BTN.outline + '" data-reveal>All articles ' + ic('arrow', 'h-4 w-4') + '</a></div><div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">' + POSTS.slice(0, 4).map(function (x, i) { var h = U.postCard(x, i); return i === 3 ? h.replace('class="h-full"', 'class="h-full lg:hidden"') : h; }).join('') + '</div></div></section>';

  var faqs =
    '<section id="faqs" class="relative overflow-hidden bg-cream py-20 lg:py-28"><div class="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8"><div class="lg:col-span-5"><div class="lg:sticky lg:top-28">' + U.heading({ eyebrow: 'FAQs', title: 'Questions patients often ask' }) +
    '<div class="relative mt-8 hidden aspect-[16/11] overflow-hidden rounded-3xl shadow-xl lg:block" data-reveal="zoom"><div data-parallax=".06" class="absolute inset-x-0 -top-[8%] h-[116%]">' + IMG.tag('doctorDesk', { cls: 'h-full w-full object-cover' }) + '</div></div>' +
    '<a href="faqs.html" class="' + U.BTN.dark + ' mt-8" data-reveal>View all FAQs ' + ic('arrow', 'h-4 w-4') + '</a></div></div><div class="lg:col-span-7 lg:pt-[50px]">' + U.faqList(FAQS.slice(0, 5)) + '</div></div></section>';

  U.mount(hero + marquee + about + services + chambers + appointment + testimonials + blog + faqs);

  /* Chamber explorer */
  U.$$('[data-ch]').forEach(function (b) {
    b.addEventListener('click', function () {
      U.$$('[data-ch]').forEach(function (x) { x.setAttribute('aria-selected', 'false'); }); b.setAttribute('aria-selected', 'true');
      document.getElementById('chPanel').innerHTML = chPanel(U.chamber(b.dataset.ch));
    });
  });

  /* Testimonial carousel */
  var ts = document.getElementById('tScroll'), paused = false;
  function step(dir) { var max = ts.scrollWidth - ts.clientWidth; if (dir > 0 && ts.scrollLeft >= max - 8) ts.scrollTo({ left: 0 }); else if (dir < 0 && ts.scrollLeft <= 8) ts.scrollTo({ left: max }); else ts.scrollBy({ left: dir * ts.clientWidth * 0.8 }); }
  document.getElementById('tNext').addEventListener('click', function () { step(1); });
  document.getElementById('tPrev').addEventListener('click', function () { step(-1); });
  ts.addEventListener('pointerenter', function () { paused = true; }); ts.addEventListener('pointerleave', function () { paused = false; });
  ts.addEventListener('focusin', function () { paused = true; }); ts.addEventListener('focusout', function () { paused = false; });
  ts.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  if (!U.reduce) setInterval(function () { if (!paused && !document.hidden) step(1); }, 5500);
})();
