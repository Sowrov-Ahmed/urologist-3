/* Chambers page: schedule, fees and map for each location, plus online consultation. */
(function () {
  var U = UI, ic = U.ic, S = SITE;
  var cards = CHAMBERS.map(function (c, i) {
    var flip = i % 2 === 1;
    return '<article class="grid overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-forest/10 ring-1 ring-ink/5 lg:grid-cols-2" data-reveal="' + (flip ? 'left' : 'right') + '">' +
      '<div class="flex flex-col p-7 sm:p-10 ' + (flip ? 'lg:order-2' : '') + '"><span class="inline-flex w-fit items-center gap-2 rounded-full bg-mint/25 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-sea">' + ic('pin', 'h-3.5 w-3.5') + c.area + '</span>' +
      '<h2 class="mt-4 font-display text-3xl font-semibold text-pine">' + c.name + '</h2><div class="mt-6 text-ink/75">' + U.chamberDetails(c, false).replace(/text-mint/g, 'text-sea') + '</div>' +
      '<div class="mt-7 grid grid-cols-2 gap-3"><div class="rounded-2xl bg-mist p-4"><p class="text-xs text-ink/55">New patient</p><p class="font-display text-xl font-semibold text-pine">' + U.bdt(c.fee) + '</p></div><div class="rounded-2xl bg-mist p-4"><p class="text-xs text-ink/55">Follow-up (14 days)</p><p class="font-display text-xl font-semibold text-pine">' + U.bdt(c.follow) + '</p></div></div>' +
      '<div class="mt-8 flex flex-wrap gap-3"><a href="appointment.html?chamber=' + c.id + '" class="' + U.BTN.dark + '">Book here ' + ic('arrow', 'h-4 w-4') + '</a><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address) + '" class="' + U.BTN.outline + '">' + ic('pin', 'h-4 w-4') + 'Get directions</a></div></div>' +
      '<div class="min-h-80 bg-forest ' + (flip ? 'lg:order-1' : '') + '">' + U.mapEmbed(c.mapQ, 'h-full min-h-80 w-full') + '</div></article>';
  }).join('<div class="h-8"></div>');

  var online =
    '<section class="relative isolate overflow-hidden bg-pine py-16 text-white lg:py-24"><div aria-hidden="true" data-parallax="-.12" class="absolute -left-24 top-0 -z-10 h-80 w-80 animate-spin-slow rounded-full border border-dashed border-mint/25"></div><div class="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8"><div>' +
    U.heading({ eyebrow: 'Online consultation', title: 'Can’t travel? Consult by video', sub: 'Ideal for follow-ups, report reviews and second opinions from anywhere in Bangladesh or abroad.', dark: true }) +
    '<div class="mt-8 flex flex-wrap gap-3" data-reveal><a target="_blank" rel="noopener noreferrer" href="https://wa.me/' + S.wa + '?text=' + encodeURIComponent('Assalamu alaikum, I would like to book a video consultation.') + '" class="' + U.BTN.mint + '">' + ic('video', 'h-4 w-4') + 'Request video consult</a><a href="tel:' + S.tel + '" class="' + U.BTN.ghost + '">' + ic('phone', 'h-4 w-4') + S.phone + '</a></div></div>' +
    '<div class="min-w-0 space-y-4"><figure class="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-forest shadow-2xl shadow-black/30" data-reveal="zoom">' + IMG.tag('doctorLaptop', { cls: 'h-full w-full object-cover', pos: '60% 30%' }) + '<figcaption class="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/70 px-3.5 py-2 text-xs font-semibold backdrop-blur">' + ic('video', 'h-4 w-4 text-mint') + 'Video consultations, daily evenings</figcaption></figure>' +
    '<ul class="grid gap-4 sm:grid-cols-2">' + [['clock', 'Daily 9:30 – 10:30 PM', 'Evening video sessions'], ['mail', 'Share reports first', 'Send PDFs or photos on WhatsApp'], ['shield', U.bdt(1000) + ' per session', 'Includes written advice'], ['activity', 'E-prescription', 'Delivered within the hour']].map(function (x, i) { return '<li data-reveal data-delay="' + i * 100 + '" class="h-full"><div class="h-full rounded-2xl border border-white/10 bg-white/[.06] p-6 backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:border-mint/50"><span class="text-mint">' + ic(x[0], 'h-6 w-6') + '</span><p class="mt-4 font-semibold">' + x[1] + '</p><p class="mt-1 text-sm text-pale">' + x[2] + '</p></div></li>'; }).join('') + '</ul></div></div></section>';

  U.mount(U.hero({ eyebrow: 'Chambers', title: 'Find a chamber <span class="font-display italic text-mint">near you</span>', sub: 'Three convenient locations with clear visiting hours and transparent fees.', img: 'reception', pos: '40% 50%' }) +
    '<section class="bg-cream py-16 lg:py-24"><div class="mx-auto max-w-7xl px-5 lg:px-8">' + cards + '</div></section>' + online);
})();
