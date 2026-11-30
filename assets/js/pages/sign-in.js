/* Sign in / create account / reset password with client-side validation. */
(function () {
  var U = UI, ic = U.ic;
  function pass(id, label, ac) {
    return '<div>' + '<label for="f-' + id + '" class="mb-2 block text-sm font-semibold text-pine">' + label + '<span class="text-sea"> *</span></label><div class="relative"><span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40">' + ic('lock', 'h-4 w-4') + '</span>' +
      '<input id="f-' + id + '" name="' + id + '" type="password" autocomplete="' + ac + '" placeholder="At least 8 characters" aria-describedby="e-' + id + '" class="' + U.INPUT + ' pl-11 pr-12"><button type="button" data-eye aria-label="Show password" class="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink/45 transition hover:text-sea">' + ic('eye', 'h-4 w-4') + '</button></div>' + U.err(id) + '</div>';
  }
  var tab = 'rounded-full px-6 py-3 text-sm font-semibold transition duration-300 text-ink/60 aria-selected:bg-pine aria-selected:text-white aria-selected:shadow-lg';

  var forms = {
    in: '<form data-f="in" novalidate class="space-y-5">' + U.field({ id: 'phone', label: 'Mobile number or email', ph: '01XXXXXXXXX', ac: 'username', icon: 'user' }) + pass('password', 'Password', 'current-password') +
      '<div class="flex items-center justify-between text-sm"><label class="flex items-center gap-2 text-ink/70"><input type="checkbox" class="h-4 w-4 rounded accent-sea">Remember me</label><button type="button" data-go="reset" class="font-semibold text-sea hover:underline">Forgot password?</button></div><button type="submit" class="' + U.BTN.dark + ' w-full !py-4">Sign in ' + ic('arrow', 'h-4 w-4') + '</button></form>',
    up: '<form data-f="up" novalidate class="space-y-5">' + U.field({ id: 'name', label: 'Full name', ph: 'Your full name', ac: 'name', icon: 'user' }) + '<div class="grid gap-4 sm:grid-cols-2">' + U.field({ id: 'phone', label: 'Mobile number', ph: '01XXXXXXXXX', type: 'tel', ac: 'tel', icon: 'phone' }) + U.field({ id: 'email', label: 'Email', ph: 'you@example.com', type: 'email', ac: 'email', icon: 'mail' }) + '</div>' + pass('password', 'Password', 'new-password') +
      '<label class="flex items-start gap-3 text-sm text-ink/70"><input name="terms" type="checkbox" class="mt-1 h-4 w-4 rounded accent-sea">I agree to the <a href="terms.html" class="font-semibold text-sea hover:underline">Terms</a> and <a href="privacy.html" class="font-semibold text-sea hover:underline">Privacy Policy</a>.</label><p data-err="terms" class="hidden text-xs font-medium text-red-600" role="alert"></p><button type="submit" class="' + U.BTN.dark + ' w-full !py-4">Create account ' + ic('arrow', 'h-4 w-4') + '</button></form>',
    reset: '<form data-f="reset" novalidate class="space-y-5"><p class="text-sm text-ink/65">Enter your registered mobile number or email and we will send a reset link.</p>' + U.field({ id: 'phone', label: 'Mobile number or email', ph: '01XXXXXXXXX', icon: 'user' }) + '<button type="submit" class="' + U.BTN.dark + ' w-full !py-4">Send reset link</button><button type="button" data-go="in" class="w-full text-center text-sm font-semibold text-sea hover:underline">Back to sign in</button></form>'
  };

  var left =
    '<div class="relative hidden overflow-hidden bg-pine p-12 text-white lg:flex lg:flex-col lg:justify-between"><div aria-hidden="true" class="absolute inset-0"><div data-parallax=".1" class="absolute inset-x-0 -top-[10%] h-[120%]">' + IMG.tag('doctorHallway', { cls: 'h-full w-full object-cover object-top opacity-40', alt: '' }) + '</div><div class="absolute inset-0 bg-gradient-to-t from-pine via-pine/70 to-pine/30"></div></div>' +
    '<div class="relative">' + U.logo() + '</div><div class="relative"><h2 class="font-display text-4xl font-semibold leading-tight">Your care, <span class="italic text-mint">in one place.</span></h2><ul class="mt-8 space-y-4">' +
    ['Manage and reschedule appointments', 'Access visit summaries and prescriptions', 'Receive reminders by SMS and WhatsApp'].map(function (t) { return '<li class="flex items-center gap-3 text-sm text-pale"><span class="grid h-7 w-7 place-items-center rounded-full bg-mint text-ink">' + ic('check', 'h-4 w-4') + '</span>' + t + '</li>'; }).join('') + '</ul></div></div>';

  var right =
    '<div class="p-6 sm:p-12"><div id="tabs" role="tablist" aria-label="Account" class="inline-flex rounded-full bg-mist p-1"><button role="tab" type="button" data-t="in" aria-selected="true" class="' + tab + '">Sign in</button><button role="tab" type="button" data-t="up" aria-selected="false" class="' + tab + '">Create account</button></div>' +
    '<h1 id="stitle" class="mt-8 font-display text-3xl font-semibold text-pine">Welcome back</h1><p id="ssub" class="mb-8 mt-2 text-sm text-ink/60">Sign in to manage your appointments.</p><div id="sform">' + forms.in + '</div></div>';

  U.mount('<section class="relative isolate overflow-hidden bg-pine pb-24 pt-32 lg:pb-32 lg:pt-40"><div aria-hidden="true" data-parallax="-.12" class="absolute -right-32 top-10 -z-10 h-[28rem] w-[28rem] animate-spin-slow rounded-full border border-dashed border-mint/25"></div><div aria-hidden="true" data-parallax=".1" class="absolute -left-20 bottom-10 -z-10 h-64 w-64 animate-blob rounded-full bg-mint/10 blur-3xl"></div>' +
    '<div class="mx-auto max-w-5xl px-5 lg:px-8"><div class="grid animate-rise overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-black/40 lg:grid-cols-2" id="card">' + left + right + '</div></div></section>');

  var mode = 'in', wrap = document.getElementById('sform'), copy = { in: ['Welcome back', 'Sign in to manage your appointments.'], up: ['Create your account', 'Book faster and keep your visit history together.'], reset: ['Reset password', 'We will help you get back in.'] };
  function show(m) {
    mode = m; wrap.innerHTML = forms[m]; document.getElementById('stitle').textContent = copy[m][0]; document.getElementById('ssub').textContent = copy[m][1];
    U.$$('[data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === m); });
    bind();
  }
  function bind() {
    var f = wrap.querySelector('form');
    U.$$('[data-go]', wrap).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.go); }); });
    U.$$('[data-eye]', wrap).forEach(function (b) { b.addEventListener('click', function () { var i = b.parentNode.querySelector('input'), s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var ok;
      var idRule = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid mobile number or email.'; };
      if (mode === 'in') ok = U.validate(f, { phone: idRule, password: U.RULES.pass });
      else if (mode === 'up') {
        ok = U.validate(f, { name: U.RULES.name, phone: U.RULES.phone, email: U.RULES.email, password: U.RULES.pass });
        var te = U.$('[data-err="terms"]', f); if (!f.elements.terms.checked) { ok = false; te.textContent = 'Please accept the terms to continue.'; te.classList.remove('hidden'); } else te.classList.add('hidden');
      } else ok = U.validate(f, { phone: idRule });
      if (!ok) return;
      var msg = { in: ['You are signed in', 'Welcome back. You can now manage your appointments.'], up: ['Account created', 'Your patient account is ready. Book your first visit anytime.'], reset: ['Check your inbox', 'If an account exists, a reset link is on its way.'] }[mode];
      wrap.innerHTML = '<div class="animate-pop py-8 text-center"><span class="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint/25 text-sea">' + ic('check', 'h-10 w-10') + '</span><h2 class="mt-5 font-display text-2xl font-semibold text-pine">' + msg[0] + '</h2><p class="mt-2 text-sm text-ink/65">' + msg[1] + '</p><a href="appointment.html" class="' + U.BTN.dark + ' mt-6">Book an appointment ' + ic('arrow', 'h-4 w-4') + '</a></div>';
      U.toast(msg[0]);
    });
  }
  U.$$('[data-t]').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.t); }); });
  bind();
})();
