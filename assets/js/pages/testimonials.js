/* Testimonials page: rating summary, topic filter and review grid. */
(function () {
  var U = UI, ic = U.ic;
  var tags = ['All'].concat(TESTIMONIALS.map(function (t) { return t.tag; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var chip = 'rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 border-ink/10 bg-white text-ink/70 hover:border-sea hover:text-sea aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white';
  var bars = [[5, 94], [4, 5], [3, 1], [2, 0], [1, 0]];

  var summary =
    '<div class="relative z-10 -mt-16 grid gap-6 rounded-[2rem] bg-white p-7 shadow-2xl shadow-forest/10 ring-1 ring-ink/5 sm:p-10 md:grid-cols-2 lg:grid-cols-3" data-reveal><div class="text-center md:text-left"><p class="font-display text-7xl font-semibold text-pine"><span data-count="4.9" data-dec="1">4.9</span></p>' + '<div class="mt-2 flex justify-center md:justify-start">' + U.stars(5, 'h-6 w-6') + '</div><p class="mt-2 text-sm text-ink/60">Based on 1,200+ verified patient reviews</p></div>' +
    '<ul class="space-y-2.5 self-center">' + bars.map(function (b) { return '<li class="flex items-center gap-3 text-xs text-ink/60"><span class="w-10">' + b[0] + ' star</span><span class="h-2 flex-1 overflow-hidden rounded-full bg-mist"><span class="block h-full rounded-full bg-gradient-to-r from-sea to-mint" style="width:' + b[1] + '%"></span></span><span class="w-8 text-right">' + b[1] + '%</span></li>'; }).join('') + '</ul>' +
    '<ul class="grid grid-cols-2 gap-3 self-center md:col-span-2 lg:col-span-1">' + [['96%', 'would recommend'], ['2 days', 'average recovery return'], ['< 2 hrs', 'booking confirmation'], ['11 mo.', 'average infection-free']].map(function (x) { return '<li class="rounded-2xl bg-mist p-4 text-center"><p class="font-display text-xl font-semibold text-pine">' + x[0] + '</p><p class="text-xs text-ink/55">' + x[1] + '</p></li>'; }).join('') + '</ul></div>';

  var body = '<section class="relative bg-cream pb-20 lg:pb-28"><div class="mx-auto max-w-7xl px-5 lg:px-8">' + summary +
    '<div class="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by topic">' + tags.map(function (t, i) { return '<button type="button" data-tag="' + t + '" aria-pressed="' + (i === 0) + '" class="' + chip + '">' + t + '</button>'; }).join('') + '</div>' +
    '<div id="tgrid" class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite"></div>' +
    '<div class="mt-14 text-center" data-reveal><a href="appointment.html" class="' + U.BTN.dark + '">Book your consultation ' + ic('arrow', 'h-4 w-4') + '</a></div></div></section>';

  U.mount(U.hero({ eyebrow: 'Testimonials', title: 'Trusted by <span class="font-display italic text-mint">thousands of patients</span>', sub: 'Real experiences from patients across Dhaka, Narayanganj and Chattogram.', img: 'doctorDesk', pos: '60% 30%', overlap: true }) + body);

  var tag = 'All', grid = document.getElementById('tgrid');
  function render() {
    grid.innerHTML = TESTIMONIALS.filter(function (t) { return tag === 'All' || t.tag === tag; }).map(function (t, i) { return U.testimonialCard(t, false, i); }).join('');
    U.activate();
  }
  U.$$('[data-tag]').forEach(function (b) { b.addEventListener('click', function () { tag = b.dataset.tag; U.$$('[data-tag]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
  render();
})();
