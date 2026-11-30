/* Blog listing with category filter and search. */
(function () {
  var U = UI, ic = U.ic;
  var cats = ['All'].concat(POSTS.map(function (p) { return p.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var chip = 'rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 border-ink/10 bg-white text-ink/70 hover:border-sea hover:text-sea aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white';

  var body =
    '<section class="bg-cream py-16 lg:py-24"><div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">' +
    '<div class="flex flex-wrap gap-2" role="group" aria-label="Filter by category">' + cats.map(function (c, i) { return '<button type="button" data-cat="' + c + '" aria-pressed="' + (i === 0) + '" class="' + chip + '">' + c + '</button>'; }).join('') + '</div>' +
    '<div class="relative w-full lg:max-w-xs"><label for="bq" class="sr-only">Search articles</label><span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40">' + ic('search', 'h-4 w-4') + '</span><input id="bq" type="search" placeholder="Search articles" class="' + U.INPUT + ' !rounded-full bg-white pl-11"></div></div>' +
    '<div id="bgrid" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite"></div></div></section>';

  U.mount(U.hero({ eyebrow: 'Health articles', title: 'Clear answers to <span class="font-display italic text-mint">common questions</span>', sub: 'Practical guidance on kidney, prostate and urinary health from the clinic.', img: 'lab' }) + body);

  var cat = 'All', term = '', grid = document.getElementById('bgrid');
  function render() {
    var list = POSTS.filter(function (p) { return (cat === 'All' || p.cat === cat) && (p.title + ' ' + p.excerpt).toLowerCase().indexOf(term) > -1; });
    grid.innerHTML = list.length ? list.map(U.postCard).join('') : '<p class="col-span-full rounded-3xl bg-white p-10 text-center text-ink/60">No articles match your search. Try a different keyword or category.</p>';
    U.activate();
  }
  U.$$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.cat; U.$$('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
  document.getElementById('bq').addEventListener('input', function (e) { term = e.target.value.trim().toLowerCase(); render(); });
  render();
})();
