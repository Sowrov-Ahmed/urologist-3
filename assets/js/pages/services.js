/* Services listing page. */
(function () {
  var U = UI, ic = U.ic;
  var steps = [['calendar', 'Book a consultation', 'Choose a chamber and time that suits you.'], ['steth', 'Examine & diagnose', 'Focused examination, ultrasound and tests on site.'], ['target', 'Personal plan', 'Options explained clearly, with costs in BDT.'], ['heart', 'Treat & follow up', 'Safe procedure and structured follow-up.']];

  var grid = '<section class="bg-white py-20 lg:py-28"><div class="mx-auto max-w-7xl px-5 lg:px-8">' + U.heading({ eyebrow: 'What we treat', title: 'Six areas of specialist urology care', center: true, sub: 'Estimated costs shown are surgeon-inclusive ranges and are confirmed after examination.' }) +
    '<div class="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">' + SERVICES.map(U.serviceCard).join('') + '</div></div></section>';

  var process = '<section class="relative isolate overflow-hidden bg-pine py-20 text-white lg:py-28"><div aria-hidden="true" data-parallax="-.12" class="absolute -right-32 top-10 -z-10 h-[26rem] w-[26rem] animate-spin-slow rounded-full border border-dashed border-mint/25"></div><div class="mx-auto max-w-7xl px-5 lg:px-8">' +
    U.heading({ eyebrow: 'Your care journey', title: 'From first visit to full recovery', center: true, dark: true }) +
    '<ol class="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">' + steps.map(function (s, i) {
      return '<li data-reveal data-delay="' + i * 120 + '" class="h-full"><div class="group relative h-full rounded-3xl border border-white/10 bg-white/[.06] p-7 backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-mint/50 hover:bg-white/10"><span class="absolute right-6 top-5 font-display text-5xl font-semibold text-white/10">' + (i + 1) + '</span><span class="grid h-14 w-14 place-items-center rounded-2xl bg-mint/15 text-mint transition duration-500 group-hover:bg-mint group-hover:text-ink">' + ic(s[0], 'h-7 w-7') + '</span><h3 class="mt-6 font-display text-xl font-semibold">' + s[1] + '</h3><p class="mt-2 text-sm text-pale">' + s[2] + '</p></div></li>';
    }).join('') + '</ol></div></section>';

  U.mount(U.hero({ eyebrow: 'Services', title: 'Complete urological care under <span class="font-display italic text-mint">one specialist</span>', sub: 'Diagnosis, medicine, laser and keyhole surgery, and long-term follow-up.', img: 'surgery', extra: '<a href="appointment.html" class="' + U.BTN.mint + '">Book appointment ' + ic('arrow', 'h-4 w-4') + '</a>' }) + grid + process);
})();
