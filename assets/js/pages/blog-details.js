/* Blog details: article body, share actions, author card and related reads. Reads ?p=post-id. */
(function () {
  var U = UI, ic = U.ic, S = SITE;
  var p = POSTS.filter(function (x) { return x.id === U.q('p'); })[0] || POSTS[0];
  document.title = p.title + ' | Dr. Nabila Rahman';
  var related = POSTS.filter(function (x) { return x.id !== p.id; }).slice(0, 3);
  var url = location.href;

  var meta = '<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-pale"><span class="inline-flex items-center gap-2 rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-mint">' + p.cat + '</span><span class="inline-flex items-center gap-2">' + ic('calendar', 'h-4 w-4 text-mint') + U.fmtDate(p.date) + '</span><span class="inline-flex items-center gap-2">' + ic('clock', 'h-4 w-4 text-mint') + p.read + ' min read</span><span class="inline-flex items-center gap-2">' + ic('user', 'h-4 w-4 text-mint') + S.name + '</span></div>';

  var share = '<div class="flex flex-wrap items-center gap-3"><span class="text-sm font-semibold text-pine">Share</span>' + [
    ['WhatsApp', 'whatsapp', 'https://wa.me/?text=' + encodeURIComponent(p.title + ' ' + url)],
    ['Facebook', 'facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url)],
    ['LinkedIn', 'linkedin', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)]
  ].map(function (s) { return '<a target="_blank" rel="noopener noreferrer" href="' + s[2] + '" aria-label="Share on ' + s[0] + '" class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-pine transition hover:-translate-y-1 hover:border-sea hover:bg-sea hover:text-white">' + ic(s[1], 'h-4 w-4') + '</a>'; }).join('') +
    '<button type="button" id="copyLink" aria-label="Copy link" class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-pine transition hover:-translate-y-1 hover:border-sea hover:bg-sea hover:text-white">' + ic('share', 'h-4 w-4') + '</button></div>';

  var article =
    '<section class="relative bg-cream pb-16 lg:pb-24"><div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8"><article class="min-w-0 lg:col-span-8">' +
    '<div class="relative z-10 -mt-16 aspect-[16/9] overflow-hidden rounded-[2rem] bg-forest shadow-2xl shadow-forest/20" data-reveal="zoom"><div data-parallax=".07" class="absolute inset-x-0 -top-[8%] h-[116%]">' + IMG.tag(p.img, { cls: 'h-full w-full object-cover', eager: 1 }) + '</div></div>' +
    '<div class="mt-10 rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-10"><p class="text-lg font-medium leading-relaxed text-pine" data-reveal>' + p.excerpt + '</p><div class="mt-6 space-y-6">' +
    p.body.map(function (b) { return '<div data-reveal>' + (b.h ? '<h2 class="mb-2 font-display text-2xl font-semibold text-pine">' + b.h + '</h2>' : '') + '<p class="leading-relaxed text-ink/75">' + b.p + '</p></div>'; }).join('') + '</div>' +
    '<div class="mt-8 flex gap-4 rounded-2xl border border-mint/40 bg-mint/10 p-5" data-reveal><span class="text-sea">' + ic('info', 'h-6 w-6') + '</span><p class="text-sm text-pine">This article is for general information. If you have severe pain, fever, blood in the urine or cannot pass urine, seek medical care immediately.</p></div>' +
    '<div class="mt-8 border-t border-ink/10 pt-6">' + share + '</div></div>' +
    '<div class="mt-8 flex flex-col items-center gap-6 rounded-[2rem] bg-pine p-7 text-white sm:flex-row" data-reveal><div class="h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-mint/40">' + IMG.tag('doctorPortrait', { cls: 'h-full w-full object-cover object-top' }) + '</div><div class="text-center sm:text-left"><p class="text-xs font-semibold uppercase tracking-[.16em] text-mint">Written by</p><h3 class="font-display text-xl font-semibold">' + S.name + '</h3><p class="mt-1 text-sm text-pale">' + S.title + '. ' + S.degrees + '.</p></div><a href="appointment.html" class="' + U.BTN.mint + ' sm:ml-auto">Book a visit</a></div></article>' +
    '<aside class="lg:col-span-4"><div class="space-y-6 lg:sticky lg:top-28 lg:pt-6"><div class="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5" data-reveal="left"><h3 class="font-display text-xl font-semibold text-pine">More to read</h3><ul class="mt-4 space-y-4">' + related.map(function (r) { return '<li><a href="blog-details.html?p=' + r.id + '" class="group flex gap-4"><span class="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-forest">' + IMG.tag(r.img, { cls: 'h-full w-full object-cover transition duration-500 group-hover:scale-110', alt: '' }) + '</span><span><span class="block text-xs text-sea">' + r.cat + '</span><span class="mt-1 block text-sm font-semibold leading-snug text-pine transition group-hover:text-sea">' + r.title + '</span></span></a></li>'; }).join('') + '</ul></div>' +
    '<div class="rounded-3xl bg-gradient-to-br from-mint to-sea p-7 text-ink" data-reveal="left" data-delay="100"><h3 class="font-display text-xl font-semibold">Worried about symptoms?</h3><p class="mt-2 text-sm text-ink/75">Get a clear answer from a specialist. Chambers in Gulshan, Dhanmondi and Chattogram.</p><a href="appointment.html" class="' + U.BTN.dark + ' mt-5">Book appointment ' + ic('arrow', 'h-4 w-4') + '</a></div></div></aside></div></section>';

  U.mount(U.hero({ eyebrow: 'Health article', title: p.title, img: p.img, extra: meta, overlap: true }) + article);
  document.getElementById('copyLink').addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { U.toast('Link copied to clipboard'); }, function () { U.toast('Copy is not available in this browser'); });
  });
})();
