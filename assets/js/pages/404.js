/* 404 page. */
(function () {
  var U = UI, ic = U.ic;
  var links = [['index.html', 'Home', 'activity'], ['services.html', 'Services', 'steth'], ['chambers.html', 'Chambers', 'pin'], ['blog.html', 'Articles', 'search']];
  U.mount('<section class="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-16 pt-32 text-white" data-mouse>' +
    '<div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(55%_55%_at_50%_40%,rgba(107,227,179,.2),transparent_70%)]"></div>' +
    '<div aria-hidden="true" data-parallax="-.1" class="absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-mint/20"></div>' +
    '<div class="mx-auto max-w-3xl px-5 text-center"><div data-depth="30" class="transition-[translate] duration-300 ease-out"><p class="animate-float font-display text-[8rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_#6BE3B3] sm:text-[12rem]">404</p></div>' +
    '<h1 class="mt-4 animate-rise font-display text-3xl font-semibold sm:text-5xl">This page took a wrong turn</h1><p class="mx-auto mt-4 max-w-md animate-rise text-pale [animation-delay:150ms]">The page you are looking for may have moved or no longer exists. Let’s get you back on track.</p>' +
    '<div class="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:300ms]"><a href="index.html" class="' + U.BTN.mint + '">Back to home ' + ic('arrow', 'h-4 w-4') + '</a><a href="appointment.html" class="' + U.BTN.ghost + '">Book appointment</a></div>' +
    '<ul class="mt-12 grid animate-rise grid-cols-2 gap-3 [animation-delay:450ms] sm:grid-cols-4">' + links.map(function (l) { return '<li><a href="' + l[0] + '" class="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-sm font-medium transition duration-300 hover:-translate-y-1 hover:border-mint/50 hover:bg-white/10"><span class="text-mint">' + ic(l[2], 'h-6 w-6') + '</span>' + l[1] + '</a></li>'; }).join('') + '</ul></div></section>');
})();
