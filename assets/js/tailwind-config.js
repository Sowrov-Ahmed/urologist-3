/* Tailwind v4 (browser build) theme configuration: palette, fonts and motion tokens.
   Loaded BEFORE the Tailwind CDN script so the theme is registered on first compile. */
(function () {
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';
  document.head.appendChild(link);

  var theme = document.createElement('style');
  theme.setAttribute('type', 'text/tailwindcss');
  theme.textContent = `
@theme {
  --color-ink: #041A1B;
  --color-pine: #082425;
  --color-deep: #0B292A;
  --color-forest: #17494A;
  --color-sea: #3E9D8C;
  --color-mint: #6BE3B3;
  --color-gold: #D8B56D;
  --color-cream: #F7F5EE;
  --color-mist: #EBF3F0;
  --color-pale: #B8D2D1;

  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Playfair Display", Georgia, "Times New Roman", serif;

  --animate-rise: rise .9s cubic-bezier(.2,.7,.2,1) both;
  --animate-float: float 6s ease-in-out infinite;
  --animate-float-slow: float 9s ease-in-out infinite;
  --animate-spin-slow: turn 48s linear infinite;
  --animate-spin-rev: turn-rev 64s linear infinite;
  --animate-marquee: marquee 40s linear infinite;
  --animate-pulse-ring: pulse-ring 2.2s cubic-bezier(.2,.6,.3,1) infinite;
  --animate-sheen: sheen 4s ease-in-out infinite;
  --animate-blob: blob 14s ease-in-out infinite;
  --animate-drift: drift 12s ease-in-out infinite;
  --animate-wiggle: wiggle 4s ease-in-out infinite;
  --animate-word: word .6s cubic-bezier(.2,.7,.2,1) both;
  --animate-pop: pop .6s cubic-bezier(.2,.9,.3,1.3) both;

  @keyframes rise { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
  @keyframes turn { to { transform: rotate(360deg); } }
  @keyframes turn-rev { to { transform: rotate(-360deg); } }
  @keyframes marquee { to { transform: translateX(-50%); } }
  @keyframes pulse-ring { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.9); opacity: 0; } }
  @keyframes sheen { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  @keyframes blob { 0%,100% { border-radius: 42% 58% 60% 40% / 45% 40% 60% 55%; } 50% { border-radius: 60% 40% 40% 60% / 55% 60% 40% 45%; } }
  @keyframes drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(18px,-22px); } }
  @keyframes wiggle { 0%,86%,100% { transform: rotate(0); } 90% { transform: rotate(-12deg); } 94% { transform: rotate(12deg); } 98% { transform: rotate(-6deg); } }
  @keyframes word { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }
  @keyframes pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
}`;
  document.head.appendChild(theme);

  /* Base guards: never allow sideways scrolling, keep media inside its box, respect notches. */
  var base = document.createElement('style');
  base.textContent = 'html{overflow-x:clip;-webkit-text-size-adjust:100%}body{overflow-x:clip;min-width:320px}img,svg,video,iframe{max-width:100%}' +
    'html.overflow-hidden,body.overflow-hidden{overflow:hidden}' +
    'input[type=date]::-webkit-calendar-picker-indicator{cursor:pointer}' +
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}';
  document.head.appendChild(base);
})();
