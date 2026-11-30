/* Site content: doctor profile, services, chambers, articles, reviews, FAQs and legal copy. */
window.SITE = {
  name: 'Dr. Nabila Rahman',
  short: 'Dr. Nabila',
  title: 'Consultant Urologist & Laparoscopic Surgeon',
  degrees: 'MBBS (DMC) · MS (Urology) · Fellowship in Endourology (Singapore)',
  reg: 'BMDC Reg. A-62418',
  phone: '+880 1713-482910',
  tel: '+8801713482910',
  wa: '8801713482910',
  email: 'appointments@drnabilarahman.com',
  stats: { years: 14, patients: 12000, procedures: 3200, rating: 4.9 },
  social: [
    { n: 'Facebook', i: 'facebook', h: 'https://www.facebook.com/' },
    { n: 'LinkedIn', i: 'linkedin', h: 'https://www.linkedin.com/' },
    { n: 'Instagram', i: 'instagram', h: 'https://www.instagram.com/' },
    { n: 'YouTube', i: 'youtube', h: 'https://www.youtube.com/' }
  ],
  memberships: [
    'European Association of Urology — Member',
    'American Urological Association — International Member',
    'Endourological Society — Member',
    'Society of Urological Surgeons, Bangladesh — Life Member',
    'Bangladesh Medical & Dental Council — Reg. A-62418'
  ]
};

window.SERVICES = [
  {
    id: 'kidney-stone-treatment', title: 'Kidney & Ureteric Stone Treatment', icon: 'kidney', img: 'surgery',
    short: 'Laser stone removal without open surgery. Most patients go home the next day.',
    from: 85000, to: 180000, consult: 1500, duration: '30–90 minutes', stay: '1 night',
    overview: 'Severe flank pain, blood in the urine or repeated stone episodes need a clear plan, not another painkiller. Dr. Nabila matches each stone to the least invasive option, from shockwave to flexible laser surgery, then builds a prevention plan so it does not return.',
    symptoms: ['Sudden severe flank or groin pain', 'Blood in the urine', 'Burning or frequent urination', 'Nausea with pain', 'Repeated stone episodes'],
    procedures: [['ESWL', 'Shockwave lithotripsy for small stones, no incision'], ['RIRS', 'Flexible laser surgery through the natural passage'], ['Mini-PCNL', 'Keyhole removal of large kidney stones'], ['URSL & DJ stent', 'Ureteroscopic laser lithotripsy with a temporary stent']],
    faqs: [
      { q: 'Will I need open surgery for my stone?', a: 'Almost never. More than 95% of stones can be treated with shockwave or laser techniques that leave no surgical cut.' },
      { q: 'How soon can I return to work?', a: 'Most patients return to desk work within 3–5 days. A stent, if placed, is removed in a short visit after 2–3 weeks.' }
    ]
  },
  {
    id: 'prostate-care', title: 'Prostate Enlargement & PSA Care', icon: 'shield', img: 'prostateCare',
    short: 'From night-time urination to laser prostate surgery, with honest, evidence-based advice.',
    from: 110000, to: 220000, consult: 1500, duration: '45–90 minutes', stay: '1–2 nights',
    overview: 'Weak flow, getting up several times a night and a feeling of incomplete emptying are common after 45 and highly treatable. Dr. Nabila starts with medicine and lifestyle where possible, and offers HoLEP laser surgery when it genuinely helps.',
    symptoms: ['Weak or interrupted urine stream', 'Waking 2+ times at night to urinate', 'Urgency or dribbling', 'Feeling the bladder is never empty', 'Raised PSA on a blood test'],
    procedures: [['PSA & Uroflowmetry', 'Screening and flow assessment in one visit'], ['HoLEP', 'Holmium laser enucleation of the prostate'], ['TURP', 'Standard endoscopic prostate resection'], ['Prostate biopsy', 'MRI-guided sampling when cancer is suspected']],
    faqs: [
      { q: 'At what age should I check my PSA?', a: 'From age 50 for most men, or from 45 with a family history of prostate cancer. Dr. Nabila will advise based on your risk.' },
      { q: 'Is laser prostate surgery safe?', a: 'HoLEP is a well-established procedure with low bleeding risk and a short hospital stay, performed under spinal anaesthesia.' }
    ]
  },
  {
    id: 'uti-incontinence-care', title: 'UTI, Incontinence & Women’s Urology', icon: 'drop', img: 'womenHealth',
    short: 'Lasting answers for recurrent infections, urgency and bladder leakage.',
    from: 2500, to: 60000, consult: 1500, duration: '20–60 minutes', stay: 'Day care',
    overview: 'Recurrent urinary infections and bladder leakage are not something to simply live with. Culture-guided treatment, urodynamic testing and a personal prevention plan help most women feel in control again within weeks.',
    symptoms: ['Burning urination more than twice a year', 'Sudden urgency or frequent urination', 'Leakage when coughing or laughing', 'Pelvic pressure or pain', 'Blood in urine without pain'],
    procedures: [['Culture-guided therapy', 'The right antibiotic, for the right duration'], ['Urodynamic study', 'Precise bladder pressure and flow testing'], ['Bladder training', 'Pelvic floor and behavioural programme'], ['Cystoscopy', 'Look inside the bladder with a thin camera']],
    faqs: [
      { q: 'Why do my infections keep coming back?', a: 'Common causes include incomplete emptying, hidden stones and hormonal changes. A short work-up usually finds the reason.' },
      { q: 'Is a cystoscopy painful?', a: 'It is done with local anaesthetic gel and is generally well tolerated. Most patients resume normal activity the same day.' }
    ]
  },
  {
    id: 'mens-sexual-health', title: 'Men’s Sexual & Fertility Health', icon: 'heart', img: 'menHealth',
    short: 'Discreet, respectful care for erectile, fertility and andrology concerns.',
    from: 3500, to: 95000, consult: 1500, duration: '30–60 minutes', stay: 'Day care',
    overview: 'Sexual and fertility concerns are medical conditions, and they are more common than most men think. Consultations are private, unhurried and focused on finding the cause rather than prescribing blindly.',
    symptoms: ['Difficulty achieving or keeping an erection', 'Low sperm count or infertility', 'Painful swelling in the scrotum', 'Curved or painful erection', 'Low desire or fatigue'],
    procedures: [['Hormone & semen analysis', 'Complete andrology evaluation'], ['Colour Doppler study', 'Blood-flow assessment for erectile concerns'], ['Varicocelectomy', 'Microsurgical repair to improve fertility'], ['Penile implant referral', 'Planned, counselled and coordinated care']],
    faqs: [
      { q: 'Is my consultation confidential?', a: 'Always. Records are private and shared only with your written consent.' },
      { q: 'Can couples attend together?', a: 'Yes. For fertility concerns, joint visits are encouraged and often lead to faster answers.' }
    ]
  },
  {
    id: 'urologic-cancer-care', title: 'Urologic Cancer Screening & Surgery', icon: 'target', img: 'cancerScreening',
    short: 'Early detection and precise surgery for kidney, bladder and prostate cancers.',
    from: 150000, to: 450000, consult: 1500, duration: '2–4 hours', stay: '3–5 nights',
    overview: 'Blood in the urine, a new kidney mass or a rising PSA deserve prompt attention. Dr. Nabila coordinates imaging, biopsy and minimally invasive surgery, and works with oncology colleagues so you never have to navigate it alone.',
    symptoms: ['Painless blood in the urine', 'A mass found on ultrasound or CT', 'Persistently rising PSA', 'Unexplained weight loss with flank pain', 'Hard lump in the testis'],
    procedures: [['Cystoscopy & TURBT', 'Diagnosis and removal of bladder tumours'], ['Laparoscopic nephrectomy', 'Keyhole kidney surgery'], ['Radical prostatectomy', 'Nerve-sparing where oncologically safe'], ['Multidisciplinary review', 'Joint planning with oncologists']],
    faqs: [
      { q: 'I saw blood once in my urine. Is it serious?', a: 'Any visible blood should be evaluated, even if it stops. A quick ultrasound and cystoscopy provide reassurance or an early diagnosis.' },
      { q: 'Will I need chemotherapy?', a: 'That depends on the final pathology. Your treatment plan is discussed openly at every step.' }
    ]
  },
  {
    id: 'pediatric-urology', title: 'Pediatric Urology', icon: 'baby', img: 'pediatricRoom',
    short: 'Gentle, child-friendly care for bedwetting, circumcision and birth-related conditions.',
    from: 20000, to: 110000, consult: 1500, duration: '30–90 minutes', stay: 'Day care',
    overview: 'Children are not small adults. Every visit is calm and age-appropriate, with parents guided through each decision. Most childhood urological conditions are very treatable when found early.',
    symptoms: ['Bedwetting beyond age 6', 'Undescended testis', 'Repeated urine infections in a child', 'Tight foreskin or swelling', 'Prenatal hydronephrosis'],
    procedures: [['Circumcision', 'Safe day-care procedure with a quick recovery'], ['Orchidopexy', 'Correction of undescended testis'], ['Hypospadias repair', 'Staged repair at the ideal age'], ['Bedwetting programme', 'Alarm therapy and bladder habits coaching']],
    faqs: [
      { q: 'When should a baby boy see a urologist?', a: 'If a testis cannot be felt in the scrotum by 6 months, an early review prevents long-term problems.' },
      { q: 'Are parents allowed in the room?', a: 'Yes, for consultations and until anaesthesia begins. Parents are with the child as soon as they wake.' }
    ]
  }
];

window.CHAMBERS = [
  {
    id: 'gulshan', name: 'Lakeview Medical Centre', area: 'Gulshan',
    address: 'House 14, Road 43, Gulshan-2, Dhaka 1212',
    daysLabel: 'Sunday – Thursday', timeLabel: '5:00 PM – 9:00 PM', days: [0, 1, 2, 3, 4], start: 17, end: 21,
    fee: 1500, follow: 800, phone: '+880 1713-482910', mapQ: 'Gulshan 2 Circle, Dhaka',
    note: 'Level 6, Suite 604. Basement parking available.'
  },
  {
    id: 'dhanmondi', name: 'Dhanmondi Kidney & Urology Care', area: 'Dhanmondi',
    address: 'House 32, Road 9/A, Dhanmondi, Dhaka 1209',
    daysLabel: 'Saturday, Monday & Wednesday', timeLabel: '10:00 AM – 2:00 PM', days: [6, 1, 3], start: 10, end: 14,
    fee: 1200, follow: 700, phone: '+880 1819-337204', mapQ: 'Dhanmondi 9/A, Dhaka',
    note: 'Ground floor, near Dhanmondi Lake. Uroflowmetry and ultrasound on site.'
  },
  {
    id: 'chattogram', name: 'Concord Medical Hub', area: 'Chattogram',
    address: '2nd Floor, Concord Tower, GEC Circle, Chattogram 4000',
    daysLabel: 'Every Friday', timeLabel: '10:00 AM – 2:00 PM', days: [5], start: 10, end: 14,
    fee: 2000, follow: 1000, phone: '+880 1819-337204', mapQ: 'GEC Circle, Chattogram',
    note: 'Visiting chamber for patients from Chattogram division.'
  }
];

/* Booking rules used by the appointment form (all times are Asia/Dhaka).
   - HOLIDAYS: chambers are closed on these dates every year (MM-DD). Add or remove as needed.
   - BOOKING.lead: same-day bookings close this many minutes before the slot starts.
   - BOOKING.window: how many days ahead a patient may book.
   - BOOKING.slot: length of each appointment slot in minutes (chamber hours live in CHAMBERS). */
window.HOLIDAYS = {
  '02-21': 'International Mother Language Day',
  '03-26': 'Independence Day',
  '04-14': 'Pohela Boishakh',
  '05-01': 'May Day',
  '12-16': 'Victory Day',
  '12-25': 'Christmas Day'
};
window.BOOKING = { lead: 120, window: 60, slot: 30 };

window.POSTS = [
  {
    id: 'prevent-kidney-stones', title: '7 Daily Habits That Help Prevent Kidney Stones', cat: 'Kidney Stones', img: 'water',
    date: '2026-02-14', read: 5,
    excerpt: 'Small changes in water, salt and diet can cut your risk of another stone by half.',
    body: [
      { p: 'Kidney stones are among the most common reasons people visit the emergency room in Dhaka, especially during the hot months. The good news: most stones are strongly influenced by everyday habits.' },
      { h: 'Drink for the colour of your urine', p: 'Aim for 2.5 to 3 litres of fluid a day so that your urine stays pale yellow. In summer or if you work outdoors, you will need more. Lemon water adds citrate, which naturally blocks stone formation.' },
      { h: 'Cut the salt, not the calcium', p: 'High salt pushes calcium into the urine. Reduce pickles, chips and added salt at the table. Keep normal dairy and calcium in your diet, as restricting it can actually increase stone risk.' },
      { h: 'Know your stone type', p: 'If you have already had a stone, ask for a stone analysis and a 24-hour urine test. Prevention advice is far more effective when it is based on what your stone is made of.' }
    ]
  },
  {
    id: 'night-urination-prostate', title: 'Frequent Urination at Night? When to See a Urologist', cat: 'Prostate Health', img: 'prostateCare',
    date: '2026-01-27', read: 4,
    excerpt: 'Waking up more than twice a night is not just ageing. Here is what it can mean.',
    body: [
      { p: 'Getting up once at night is normal after 50. Getting up three or four times, with a weak stream or urgency, usually points to a treatable cause.' },
      { h: 'Common causes', p: 'An enlarged prostate is the leading cause in men. Other reasons include diabetes, evening fluids and caffeine, sleep apnoea and an overactive bladder.' },
      { h: 'What the first visit involves', p: 'A symptom score, a simple examination, a urine test, PSA if appropriate, and an ultrasound with a flow test. Most men leave with a clear plan the same day.' },
      { h: 'Do not wait for a crisis', p: 'Sudden inability to pass urine, fever with urinary symptoms or blood in the urine should be seen the same day.' }
    ]
  },
  {
    id: 'psa-test-explained', title: 'PSA Test Explained: What Men Over 45 Should Know', cat: 'Prostate Health', img: 'lab',
    date: '2025-12-09', read: 4,
    excerpt: 'A high PSA does not always mean cancer. Understanding the number saves worry.',
    body: [
      { p: 'PSA is a protein made by the prostate. A blood test measures it, and the result helps decide whether further checks are needed.' },
      { h: 'What is a normal value?', p: 'It rises with age. Below 2.5 ng/mL is reassuring under 50, while up to 4 to 6 ng/mL can be acceptable in older men. Trends matter more than a single number.' },
      { h: 'Why PSA can be high without cancer', p: 'Urine infection, recent cycling, ejaculation within 48 hours or a catheter can all raise it. Repeat testing after two weeks of rest is a sensible first step.' },
      { h: 'The next step', p: 'If PSA stays raised, an MRI of the prostate can avoid unnecessary biopsies and focus on suspicious areas only.' }
    ]
  },
  {
    id: 'recurrent-uti-women', title: 'Recurrent UTIs in Women: Causes and Long-Term Fixes', cat: 'Urinary Health', img: 'hydrationWoman',
    date: '2025-11-18', read: 5,
    excerpt: 'Three or more infections a year have a cause, and usually a lasting solution.',
    body: [
      { p: 'Recurrent UTIs affect one in three women at some point. Repeated antibiotics without investigation often just delay the next episode.' },
      { h: 'Look for the reason', p: 'A urine culture, ultrasound and post-void residual check can reveal incomplete emptying, small stones or anatomical factors that keep infections coming back.' },
      { h: 'Prevention that works', p: 'Adequate fluids, timed voiding, urinating after intercourse and vaginal oestrogen after menopause reduce recurrences. Selected patients benefit from low-dose preventive therapy.' },
      { h: 'When to act quickly', p: 'Fever, shaking chills or back pain with urinary symptoms can mean the kidney is involved. Seek care the same day.' }
    ]
  },
  {
    id: 'laser-vs-open-stone-surgery', title: 'Laser Stone Surgery vs. Open Surgery: What Has Changed', cat: 'Kidney Stones', img: 'operatingRoom',
    date: '2025-10-05', read: 6,
    excerpt: 'Why open stone operations are now rare, and what modern laser care looks like.',
    body: [
      { p: 'A generation ago, a large kidney stone meant a long incision and weeks of recovery. Today, most stones are treated through the natural passage or a tiny keyhole.' },
      { h: 'How laser lithotripsy works', p: 'A thin flexible scope is passed to the stone, and a Holmium laser breaks it into dust or small fragments that are retrieved or passed easily.' },
      { h: 'Recovery', p: 'Most patients stay one night, need little pain relief and are back to routine work within a week. A temporary stent may be placed for comfort and healing.' },
      { h: 'Who still needs a larger approach?', p: 'Very large or complex staghorn stones may need mini-PCNL, a keyhole route through the back about the size of a pencil.' }
    ]
  },
  {
    id: 'bedwetting-in-children', title: 'Bedwetting in Children: When It Is Normal and When It Is Not', cat: 'Children’s Health', img: 'pediatricRoom',
    date: '2025-09-12', read: 4,
    excerpt: 'Up to 1 in 10 six-year-olds wet the bed. Understanding why helps families respond with calm.',
    body: [
      { p: 'Bedwetting is rarely anyone’s fault. In most children it is a developmental delay in how the brain and bladder communicate at night.' },
      { h: 'What helps at home', p: 'Limit fluids two hours before bed, encourage a toilet visit just before sleep, treat constipation and avoid punishment or shaming.' },
      { h: 'Alarm therapy', p: 'A bedwetting alarm is the most effective long-term treatment and works in about two-thirds of children within 8 to 12 weeks.' },
      { h: 'When to see a specialist', p: 'Daytime wetting, pain, blood in the urine, a weak stream or bedwetting that starts after months of dryness deserves an evaluation.' }
    ]
  }
];

window.TESTIMONIALS = [
  { name: 'Rafiqul Islam', area: 'Mirpur, Dhaka', tag: 'Kidney Stones', text: 'After two painful emergency visits, Dr. Nabila showed me my CT scan on screen and recommended laser surgery. I was home the next morning and back at work in four days.' },
  { name: 'Farzana Akter', area: 'Uttara, Dhaka', tag: 'UTI & Bladder', text: 'I had infections for three years. She asked questions nobody had asked before, and her prevention plan has kept me infection-free for eleven months.' },
  { name: 'Md. Anisur Rahman', area: 'Narayanganj', tag: 'Prostate', text: 'Getting up four times a night wore me down. After HoLEP I sleep through. She personally called me after discharge to check on my recovery.' },
  { name: 'Shahnaz Parveen', area: 'Banani, Dhaka', tag: 'Pediatric', text: 'My six-year-old was anxious about bedwetting. Dr. Nabila spoke to him gently, gave us a simple routine, and within two months he was dry. We are so grateful.' },
  { name: 'Tanvir Hossain', area: 'Agrabad, Chattogram', tag: 'Men’s Health', text: 'Discreet, respectful and no unnecessary tests. Her Friday chamber in Chattogram saved me a long trip to Dhaka. Highly recommended.' },
  { name: 'Prof. Kamal Uddin', area: 'Dhanmondi, Dhaka', tag: 'Prostate', text: 'As a retired physician I value evidence over habit. She explained PSA trends, avoided an unneeded biopsy and referred me for MRI instead. Exactly the right call.' }
];

window.FAQS = [
  { cat: 'Appointments', q: 'How do I book an appointment?', a: 'Use the online appointment form, call +880 1713-482910 or message us on WhatsApp. Our team confirms your slot by phone within two hours.' },
  { cat: 'Appointments', q: 'Can I consult online?', a: 'Yes. Video consultations are available for follow-ups, report reviews and second opinions. Please share your reports on WhatsApp before the call.' },
  { cat: 'Appointments', q: 'What should I bring to my first visit?', a: 'Previous prescriptions, test reports, ultrasound or CT films, and a list of current medicines. A urine sample is not needed in advance.' },
  { cat: 'Fees & Payment', q: 'What is the consultation fee?', a: 'The fee is BDT 1,500 at Gulshan, BDT 1,200 at Dhanmondi and BDT 2,000 at Chattogram. Follow-up within 14 days is discounted.' },
  { cat: 'Fees & Payment', q: 'How can I pay?', a: 'Cash, bKash, Nagad and all major debit and credit cards are accepted at every chamber. Receipts are provided for insurance claims.' },
  { cat: 'Treatment', q: 'Do you perform surgery at a hospital of my choice?', a: 'Surgeries are performed at partner hospitals in Dhaka. Dr. Nabila can also operate at a hospital you prefer, subject to facilities.' },
  { cat: 'Treatment', q: 'Is every urological problem treated with surgery?', a: 'No. Most patients are managed with medicines, lifestyle changes or simple procedures. Surgery is recommended only when it is the best option.' },
  { cat: 'Treatment', q: 'How long is recovery after laser stone surgery?', a: 'Most patients are discharged the next day and return to routine work within 3 to 5 days.' },
  { cat: 'Fees & Payment', q: 'Do you accept health insurance?', a: 'Yes. Cashless and reimbursement options are available with leading insurers. Our team will help you with the paperwork.' }
];

window.TIMELINE = [
  { y: '2008', t: 'MBBS', d: 'Dhaka Medical College, University of Dhaka' },
  { y: '2013', t: 'MS in Urology', d: 'Bangabandhu Sheikh Mujib Medical University' },
  { y: '2016', t: 'Fellowship in Endourology & Laser Surgery', d: 'Singapore, advanced training in stone and prostate surgery' },
  { y: '2018', t: 'Assistant Professor, Urology', d: 'Northern Capital Medical College Hospital' },
  { y: '2022', t: 'Associate Professor & Consultant', d: 'Lakeview Medical Centre, Dhaka' }
];

window.LEGAL = {
  terms: {
    title: 'Terms & Conditions',
    sub: 'Please read these terms before using this website or booking an appointment.',
    updated: 'Last updated: 1 January 2026',
    sections: [
      { h: 'Use of this website', p: 'This website provides general information about the practice of Dr. Nabila Rahman and allows you to request appointments. By using it you agree to these terms.' },
      { h: 'Not a substitute for medical advice', p: 'Articles and service descriptions are for general awareness only. They do not replace a consultation, diagnosis or treatment by a qualified doctor. In an emergency, call 999 or go to the nearest hospital.' },
      { h: 'Appointments', p: 'An online request is not a confirmed booking until our team contacts you. Please arrive 10 minutes early. Kindly inform us at least 3 hours before if you need to reschedule.' },
      { h: 'Fees and payments', p: 'Consultation fees are listed on the chambers page and may be revised from time to time. Procedure costs are estimated after examination and shared before treatment.' },
      { h: 'Accounts', p: 'If you create an account, you are responsible for keeping your login details secure and for the accuracy of the information you provide.' },
      { h: 'Intellectual property', p: 'All text, graphics and photographs on this website belong to the practice or its licensors and may not be copied without written permission.' },
      { h: 'Limitation of liability', p: 'While we take care to keep information accurate, we are not liable for decisions made solely on the basis of website content.' },
      { h: 'Contact', p: 'Questions about these terms can be sent to appointments@drnabilarahman.com.' }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    sub: 'How we collect, use and protect your personal and health information.',
    updated: 'Last updated: 1 January 2026',
    sections: [
      { h: 'Information we collect', p: 'We collect your name, phone number, email and appointment preferences when you use our forms, plus basic usage information such as pages visited.' },
      { h: 'How we use it', p: 'Your details are used to confirm appointments, respond to enquiries and improve our services. We do not sell your information to anyone.' },
      { h: 'Medical confidentiality', p: 'Clinical information shared with Dr. Nabila is treated as strictly confidential under medical ethics and applicable Bangladeshi law.' },
      { h: 'Sharing', p: 'We share information only with your consent, with partner hospitals involved in your care, or where required by law.' },
      { h: 'Data security', p: 'We use reasonable technical and organisational measures to protect your data. No method of transmission is completely secure, so please avoid sending sensitive documents by unsecured channels.' },
      { h: 'Cookies', p: 'This site uses only essential storage to remember your preferences and keep you signed in.' },
      { h: 'Your rights', p: 'You may request access to, correction of or deletion of your personal information at any time by contacting us.' },
      { h: 'Contact', p: 'For privacy questions, write to appointments@drnabilarahman.com or call +880 1713-482910.' }
    ]
  }
};
