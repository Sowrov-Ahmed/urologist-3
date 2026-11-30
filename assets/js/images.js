/* Central image registry. Every <img> on the site is rendered through IMG.tag().
   Each key points to a local, optimised file in /assets/images/. All photographs are local files.
   If an image fails to load, it fades out so the dark placeholder behind it shows (no broken icons).
   See IMAGE-SYSTEM.md for details. */
(function () {
  var NAME = 'Dr. Nabila Rahman';

  /* key: [local file, hosted fallback ('' = none), default alt text] */
  var MAP = {
    /* Doctor photography */
    doctorStanding:   ['doctor-standing.jpg',   '', NAME + ' standing in the clinic corridor, smiling, in her white coat'],
    doctorPortrait:   ['doctor-portrait.jpg',   '', 'Portrait of ' + NAME + ', consultant urologist'],
    doctorConference: ['doctor-conference.jpg', '', NAME + ' at a medical conference holding a folder'],
    doctorDesk:       ['doctor-desk.jpg',       '', NAME + ' leaning on her desk in the consulting room'],
    doctorHallway:    ['doctor-hallway.jpg',    '', NAME + ' reviewing a patient chart in the hospital corridor'],
    doctorConsult:    ['doctor-consult.jpg',    '', NAME + ' consulting with a patient'],
    doctorLaptop:     ['doctor-laptop.jpg',     '', NAME + ' at her desk, ready for a video consultation'],
    doctorTablet:     ['doctor-tablet.jpg',     '', NAME + ' reviewing reports on a tablet'],
    /* Clinical, service and article photography */
    consult:     ['consult.jpg',      '', 'Dr. Nabila Rahman during a consultation'],
    surgery:     ['surgical-team.avif', '', 'Urology team performing surgery in a modern operating room'],
    reception:   ['reception.jpg',    '', 'Bright, modern consulting room'],
    lobby:       ['lobby.jpg',        '', 'Bright, modern medical clinic'],
    lab:         ['clinical-room.avif', '', 'Bright clinical examination room with diagnostic equipment'],
    water:       ['hydration-glass.avif', '', 'Glass of water with fresh fruit, representing hydration advice'],
    prostateCare: ['prostate-clinic.avif', '', 'Modern outpatient consultation room prepared for a urology visit'],
    womenHealth: ['wellness-woman.avif', '', 'Woman choosing fresh vegetables as part of a healthy lifestyle'],
    menHealth:   ['clinical-room.avif', '', 'Clinical examination room with diagnostic equipment'],
    cancerScreening: ['ultrasound-exam.avif', '', 'Ultrasound examination in a clinical setting'],
    pediatricRoom: ['clinical-room.avif', '', 'Bright clinical examination room with a padded treatment table'],
    hydrationWoman: ['hydration-woman.avif', '', 'Woman drinking water as part of a healthy routine'],
    operatingRoom: ['operating-room.avif', '', 'Surgical team working in a modern operating room']
  };

  window.IMG = {
    map: MAP,
    url: function (k) { return 'assets/images/' + (MAP[k] || MAP.lobby)[0]; },
    alt: function (k) { return (MAP[k] || MAP.lobby)[2]; },
    /* IMG.tag(key, { cls, alt, eager, pos })  → <img> markup. `pos` sets object-position, e.g. '50% 20%'. */
    tag: function (k, o) {
      o = o || {};
      var m = MAP[k] || MAP.lobby;
      var alt = o.alt !== undefined ? o.alt : m[2];
      var fb = m[1] ? ' data-fallback="' + m[1] + '"' : '';
      var fail = "if(this.dataset.fallback&&this.src.indexOf('assets/images/')>-1){this.src=this.dataset.fallback}else{this.onerror=null;this.style.opacity=0}";
      return '<img src="assets/images/' + m[0] + '"' + fb + ' alt="' + alt + '"' +
        ' onerror="' + fail + '"' +
        ' loading="' + (o.eager ? 'eager' : 'lazy') + '" decoding="async"' +
        (o.eager ? ' fetchpriority="high"' : '') +
        (o.pos ? ' style="object-position:' + o.pos + '"' : '') +
        ' class="' + (o.cls || '') + '">';
    }
  };
})();
