/* Terms & Conditions and Privacy Policy (selected by body[data-legal]). */
(function () {
  var U = UI, ic = U.ic, S = SITE;
  var d = LEGAL[document.body.dataset.legal] || LEGAL.terms;
  document.title = d.title + ' | Dr. Nabila Rahman';
  var slug = function (t) { return t.toLowerCase().replace(/[^a-z]+/g, '-'); };

  var body =
    '<section class="bg-cream py-16 lg:py-24"><div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8"><aside class="min-w-0 lg:col-span-3"><nav aria-label="On this page" class="rounded-3xl bg-white p-5 sm:p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-28"><p class="text-xs font-semibold uppercase tracking-[.16em] text-sea">On this page</p><ul class="mt-4 space-y-1">' +
    d.sections.map(function (s) { return '<li><a href="#' + slug(s.h) + '" class="block rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-mist hover:text-pine">' + s.h + '</a></li>'; }).join('') + '</ul></nav></aside>' +
    '<div class="min-w-0 space-y-5 lg:col-span-9"><p class="inline-flex items-center gap-2 rounded-full bg-mint/25 px-4 py-1.5 text-xs font-semibold text-sea" data-reveal>' + ic('clock', 'h-3.5 w-3.5') + d.updated + '</p>' +
    d.sections.map(function (s, i) { return '<article id="' + slug(s.h) + '" class="scroll-mt-28 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-9" data-reveal data-delay="' + (i % 2) * 60 + '"><h2 class="font-display text-xl font-semibold text-pine sm:text-2xl">' + s.h + '</h2><p class="mt-3 leading-relaxed text-ink/70 [overflow-wrap:anywhere]">' + s.p + '</p></article>'; }).join('') +
    '<div class="flex flex-col items-start justify-between gap-4 rounded-3xl bg-pine p-7 text-white sm:flex-row sm:items-center" data-reveal><div><p class="font-display text-xl font-semibold">Questions about this policy?</p><p class="text-sm text-pale [overflow-wrap:anywhere]">Write to ' + S.email + ' or call ' + S.phone + '.</p></div><a href="contact.html" class="' + U.BTN.mint + '">Contact us ' + ic('arrow', 'h-4 w-4') + '</a></div></div></div></section>';

  U.mount(U.hero({ eyebrow: 'Legal', title: d.title, sub: d.sub, img: 'lobby' }) + body);
})();
