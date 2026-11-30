# Image System

All photography lives in `assets/images/` and is registered in `assets/js/images.js`.
Every `<img>` is produced by `IMG.tag(key, options)`; do not hard-code an `<img>` tag.

## Doctor photographs

| Key | File | Source photo | Used on |
| --- | --- | --- | --- |
| `doctorStanding` | `doctor-standing.jpg` | standing in the clinic corridor | Home hero |
| `doctorPortrait` | `doctor-portrait.jpg` | close smiling portrait | Home about, article author card |
| `doctorConference` | `doctor-conference.jpg` | holding a folder at a conference | About page story |
| `doctorDesk` | `doctor-desk.jpg` | leaning on the desk | Home FAQs, testimonials header |
| `doctorHallway` | `doctor-hallway.jpg` | reviewing a chart in the corridor | Sign-in panel |
| `doctorConsult` | `doctor-consult.jpg` | consulting a patient | Appointment header |
| `doctorLaptop` | `doctor-laptop.jpg` | seated at her laptop | Online consultation (Chambers) |
| `doctorTablet` | `doctor-tablet.jpg` | reviewing reports on a tablet | About header |

## Service and article photographs

| Key | File | Subject | Used on |
| --- | --- | --- | --- |
| `consult` | `consult.jpg` | doctor consultation | Home and FAQs |
| `surgery` | `surgical-team.avif` | urology team in surgery | Kidney-stone service, service hero, About banner |
| `reception` | `reception.jpg` | modern consulting room | Contact and Chambers headers |
| `lobby` | `lobby.jpg` | medical clinic | Fallback image and clinic pages |
| `lab` | `clinical-room.avif` | diagnostic equipment in an examination room | PSA article and health-articles header |
| `prostateCare` | `prostate-clinic.avif` | modern outpatient clinic | Prostate service and night-urination article |
| `womenHealth` | `wellness-woman.avif` | healthy lifestyle and nutrition | Women's urology service |
| `menHealth` | `clinical-room.avif` | examination room and diagnostic equipment | Men's health service |
| `cancerScreening` | `ultrasound-exam.avif` | ultrasound examination | Urologic cancer service |
| `pediatricRoom` | `clinical-room.avif` | clinical examination room | Pediatric service and bedwetting article |
| `water` | `hydration-glass.avif` | water and fresh fruit | Kidney-stone prevention article |
| `hydrationWoman` | `hydration-woman.avif` | woman drinking water | Recurrent UTI article |
| `operatingRoom` | `operating-room.avif` | surgical team in the operating room | Laser-versus-open-surgery article |

The uploaded files labelled `.png` contained AVIF image data. They are named `.avif` so their extension matches their format and static hosts can serve them with the correct MIME type. Existing doctor and clinic photos remain JPG.

## Replacing a photo

Add the optimized image to `assets/images/`, register its filename and descriptive default alt text in `assets/js/images.js`, then update the relevant service or article key in `assets/js/data.js`. Keep the filename extension consistent with the actual image format; landscapes are typically about 1200 × 800 and should remain reasonably small.

## Options

`IMG.tag('doctorStanding', { eager: 1, pos: '50% 12%', cls: '...', alt: '...' })`
- `eager` for above-the-fold images; `pos` sets the focal point (`object-position`).
- If an image is missing, it fades out so the dark placeholder behind it shows instead of a broken-image icon.
- Decorative images use `alt: ''`.
