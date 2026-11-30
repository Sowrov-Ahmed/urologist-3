/* Contact page: quick channels, validated message form, chamber list and switchable map. */
(function () {
  var U = UI, ic = U.ic, S = SITE;
  var channels = [
    ['phone', 'Call us', S.phone, 'tel:' + S.tel], ['whatsapp', 'WhatsApp', 'Chat with our team', 'https://wa.me/' + S.wa],
    ['mail', 'Email', S.email, 'mailto:' + S.email], ['clock', 'Support hours', '9 AM – 9 PM, every day', null]
  ];
  var cards = '<div class="relative z-10 mx-auto -mt-16 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:-mt-20 lg:grid-cols-4 lg:px-8">' + channels.map(function (c, i) {
    var inner = '<span class="grid h-12 w-12 place-items-center rounded-2xl bg-mint/25 text-sea transition duration-500 group-hover:bg-mint group-hover:text-ink">' + ic(c[0], 'h-6 w-6') + '</span><p class="mt-4 text-xs font-semibold uppercase tracking-[.14em] text-sea">' + c[1] + '</p><p class="mt-1 break-words text-sm font-semibold text-pine [overflow-wrap:anywhere]">' + c[2] + '</p>';
    var cls = 'group block h-full rounded-3xl bg-white p-6 shadow-xl shadow-forest/10 ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2';
    return '<div data-reveal data-delay="' + i * 100 + '" class="h-full">' + (c[3] ? '<a href="' + c[3] + '"' + (c[3].indexOf('http') === 0 ? ' target="_blank" rel="noopener noreferrer"' : '') + ' class="' + cls + '">' + inner + '</a>' : '<div class="' + cls + '">' + inner + '</div>') + '</div>';
  }).join('') + '</div>';

  var form =
    '<div class="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-10 lg:col-span-7" data-reveal><h2 class="font-display text-2xl font-semibold text-pine sm:text-3xl">Send us a message</h2><p class="mb-7 mt-2 text-sm text-ink/60">We reply within one working day.</p>' +
    '<form id="cf" novalidate class="space-y-5"><div class="grid gap-4 sm:grid-cols-2">' + U.field({ id: 'name', label: 'Full name', ph: 'Your name', ac: 'name' }) + U.field({ id: 'phone', label: 'Mobile number', ph: '01XXXXXXXXX', type: 'tel', ac: 'tel' }) + '</div>' +
    '<div class="grid gap-4 sm:grid-cols-2">' + U.field({ id: 'email', label: 'Email', ph: 'you@example.com', type: 'email', ac: 'email', req: false }) + U.select({ id: 'topic', label: 'Topic', opts: '<option value="">Select a topic</option><option>Appointment help</option><option>Reports & second opinion</option><option>Fees & insurance</option><option>Feedback</option>' }) + '</div>' +
    U.textarea({ id: 'message', label: 'Message', ph: 'How can we help?', rows: 5 }) +
    '<button type="submit" class="' + U.BTN.dark + ' w-full !py-4">Send message ' + ic('arrow', 'h-4 w-4') + '</button></form>' +
    '<div id="cdone" hidden class="animate-pop py-10 text-center"><span class="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint/25 text-sea">' + ic('check', 'h-10 w-10') + '</span><h3 class="mt-5 font-display text-2xl font-semibold text-pine">Message sent</h3><p class="mt-2 text-sm text-ink/65">Thank you. Our team will reply within one working day.</p><button type="button" id="cagain" class="' + U.BTN.outline + ' mt-6">Send another</button></div></div>';

  var side = '<div class="space-y-4 lg:col-span-5">' + CHAMBERS.map(function (c, i) {
    return '<div data-reveal="left" data-delay="' + i * 100 + '"><button type="button" data-map="' + c.id + '" aria-pressed="' + (i === 0) + '" class="group w-full rounded-3xl border border-ink/10 bg-white p-6 text-left transition duration-300 hover:border-sea aria-pressed:border-sea aria-pressed:bg-pine aria-pressed:text-white"><span class="flex items-center justify-between"><span class="font-display text-lg font-semibold">' + c.area + '</span><span class="text-xs font-semibold text-sea group-aria-pressed:text-mint">Show on map</span></span><span class="mt-2 block text-sm opacity-75">' + c.address + '</span><span class="mt-1 block text-xs opacity-60">' + c.daysLabel + ', ' + c.timeLabel + '</span></button></div>';
  }).join('') + '</div>';

  var map = '<section class="bg-cream pb-20 lg:pb-28"><div class="mx-auto max-w-7xl px-5 lg:px-8"><div class="h-[26rem] overflow-hidden rounded-[2rem] bg-forest shadow-xl" id="cmap" data-reveal="zoom">' + U.mapEmbed(CHAMBERS[0].mapQ, 'h-full w-full') + '</div></div></section>';

  U.mount(U.hero({ eyebrow: 'Contact', title: 'We’re here to <span class="font-display italic text-mint">help</span>', sub: 'Call, message or visit. Our team responds quickly and kindly.', img: 'reception', pos: '50% 40%', overlap: true }) + '<section class="relative flow-root bg-cream pb-16 lg:pb-24">' + cards + '<div class="mx-auto mt-10 grid max-w-7xl gap-8 px-5 lg:grid-cols-12 lg:px-8">' + form + side + '</div></section>' + map);

  var f = document.getElementById('cf'), done = document.getElementById('cdone');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = U.validate(f, { name: U.RULES.name, phone: U.RULES.phone, email: function (v) { return v ? U.RULES.email(v) : ''; }, topic: U.RULES.req('Please select a topic.'), message: function (v) { return v.length < 10 ? 'Please write at least a short sentence.' : ''; } });
    if (!ok) return; f.hidden = true; done.hidden = false; U.toast('Message sent successfully');
  });
  document.getElementById('cagain').addEventListener('click', function () { f.reset(); done.hidden = true; f.hidden = false; });
  U.$$('[data-map]').forEach(function (b) {
    b.addEventListener('click', function () {
      U.$$('[data-map]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.getElementById('cmap').innerHTML = U.mapEmbed(U.chamber(b.dataset.map).mapQ, 'h-full w-full');
    });
  });
})();
