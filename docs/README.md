# Dr. Nabila Rahman: Urologist Portfolio

A static, framework-free portfolio for a specialist doctor (Bangladesh, BDT pricing).

## Stack
HTML + Tailwind CSS v4 (browser build, CDN) + vanilla JavaScript. No backend, database or API.

## Structure
- `*.html`: one lean shell per page (header, footer and content are rendered by scripts).
- `assets/js/tailwind-config.js`: theme tokens (palette, fonts, animation keyframes). Loaded before Tailwind.
- `assets/js/data.js`: all content (doctor, services, chambers, articles, reviews, FAQs, legal copy).
- `assets/js/images.js`: central image registry (see `IMAGE-SYSTEM.md`).
- `assets/js/shared.js`: header, slide-out drawer, footer, floating WhatsApp and scroll-to-top buttons, parallax, reveal animations, forms and reusable components.
- `assets/js/pages/*.js`: page-specific markup and behaviour.

## Editing content
- Change doctor name, phone, WhatsApp number and email in `SITE` inside `data.js`.
- Add or edit services, chambers, articles, reviews and FAQs in the matching arrays in `data.js`.
- Detail pages read `?s=` (service id) and `?p=` (article id).

## Palette
Deep Ink `#041A1B` · Pine `#082425` · Forest Teal `#17494A` · Sea `#3E9D8C` · Mint `#6BE3B3` · Champagne `#D8B56D` · Cream `#F7F5EE` · Mist `#EBF3F0` · Pale `#B8D2D1`.

## Motion
Scroll-reveal (`data-reveal`), parallax layers (`data-parallax`), pointer depth (`data-depth`), animated counters (`data-count`). All motion is disabled when the visitor prefers reduced motion.

## Appointment rules
The booking form (`UI.booking()` in `shared.js`) is driven by data:
- `CHAMBERS[].days / start / end` in `data.js`: weekdays and hours each chamber is open (slots every `BOOKING.slot` minutes).
- `HOLIDAYS` (MM-DD): dates when every chamber is closed.
- `BOOKING.lead`: same-day slots close this many minutes before they start. `BOOKING.window`: days ahead patients can book.
- All times use Asia/Dhaka regardless of the visitor's device clock. Submitted slots are remembered in `localStorage` so they show as taken.
- Links accept `?chamber=&date=YYYY-MM-DD&time=5:00 PM&service=&visit=follow` and are validated against the schedule.
