/* FAQs page: search, category filter and accordion. */
(function () {
  var U = UI, ic = U.ic, S = SITE;
  var cats = ['All'].concat(FAQS.map(function (f) { return f.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var chip = 'rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 border-ink/10 bg-white text-ink/70 hover:border-sea hover:text-sea aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white';

  var body =
    '<section class="bg-cream py-16 lg:py-24"><div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8"><div class="lg:col-span-8"><div class="flex flex-col gap-5">' +
    '<div class="relative"><label for="fq" class="sr-only">Search questions</label><span class="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink/40">' + ic('search', 'h-5 w-5') + '</span><input id="fq" type="search" placeholder="Search questions" class="' + U.INPUT + ' !rounded-full bg-white !py-4 pl-14"></div>' +
    '<div class="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">' + cats.map(function (c, i) { return '<button type="button" data-cat="' + c + '" aria-pressed="' + (i === 0) + '" class="' + chip + '">' + c + '</button>'; }).join('') + '</div></div>' +
    '<div id="flist" class="mt-8" aria-live="polite"></div></div>' +
    '<aside class="lg:col-span-4"><div class="rounded-[2rem] bg-pine p-8 text-white shadow-xl lg:sticky lg:top-28" data-reveal="left"><span class="grid h-14 w-14 place-items-center rounded-2xl bg-mint/15 text-mint">' + ic('steth', 'h-7 w-7') + '</span><h2 class="mt-5 font-display text-2xl font-semibold">Still have a question?</h2><p class="mt-2 text-sm text-pale">Our team will gladly help with appointments, reports and costs.</p><div class="mt-6 grid gap-3"><a href="tel:' + S.tel + '" class="' + U.BTN.mint + '">' + ic('phone', 'h-4 w-4') + S.phone + '</a><a href="contact.html" class="' + U.BTN.ghost + '">Send a message</a></div></div></aside></div></section>';

  U.mount(U.hero({ eyebrow: 'FAQs', title: 'Answers to <span class="font-display italic text-mint">common questions</span>', sub: 'Appointments, fees, treatment and recovery, explained simply.', img: 'consult' }) + body);

  var cat = 'All', term = '', list = document.getElementById('flist');
  function render() {
    var items = FAQS.filter(function (f) { return (cat === 'All' || f.cat === cat) && (f.q + ' ' + f.a).toLowerCase().indexOf(term) > -1; });
    list.innerHTML = items.length ? U.faqList(items) : '<p class="rounded-3xl bg-white p-10 text-center text-ink/60">No matching questions. Try different words or call us on ' + S.phone + '.</p>';
    U.activate();
  }
  U.$$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.cat; U.$$('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
  document.getElementById('fq').addEventListener('input', function (e) { term = e.target.value.trim().toLowerCase(); render(); });
  render();
})();
