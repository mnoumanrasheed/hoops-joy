export const categories = [
  {
    slug: 'hoops',
    title: 'Embroidered Hoops',
    description:
      'Wall hoops for weddings, babies, homes and faith. Most can carry the names and dates you choose.',
  },
  {
    slug: 'tote-bags',
    title: 'Hand-Embroidered Tote Bags',
    description: 'Everyday canvas bags with flowers, cacti, hearts and line art.',
  },
  {
    slug: 'clothing',
    title: 'Embroidered Clothing',
    description: 'Threaded with tradition, worn with pride.',
  },
  {
    slug: 'gift-boxes',
    title: 'Gift Boxes & Baskets',
    description: 'Personal gifts, packed and ready to hand over.',
  },
];
export const occasions = [
  ['ramadan', 'Ramadan', 'Ramadan Gifts'],
  ['eid', 'Eid', 'Eid Gifts'],
  ['wedding', 'Wedding', 'Wedding & Nikah Gifts'],
  ['anniversary', 'Anniversary', 'Anniversary and Love Gifts'],
  ['birthday', 'Birthday', 'Birthday Gifts'],
  ['new-baby', 'New Baby', 'New Baby Gifts'],
  ['mothers-day', 'Mother’s Day', 'Mother’s Day Gifts'],
  ['graduation', 'Graduation', 'Graduation Gifts'],
  ['new-home', 'New Home', 'New Home Gifts'],
  ['hajj-umrah', 'Hajj & Umrah', 'Hajj and Umrah Gifts'],
  ['thank-you', 'Thank You', 'Thank You and Just Because'],
  ['christmas', 'Christmas', 'Christmas Gifts'],
];
const raw: [string, string, string, string][] = [
  [
    'H01',
    'Floral Couple Name Hoop',
    'hoops',
    'Two names and a date, framed with hand-stitched roses and leaves and finished with a pearl border.',
  ],
  [
    'H02',
    'Bride & Groom Calendar Hoop',
    'hoops',
    'The couple in silhouette, a fabric skirt on the bride, and a calendar with a heart on your day.',
  ],
  [
    'H03',
    '“Created in Pairs” Nikah Hoop',
    'hoops',
    'The verse “And We created you in pairs” (Quran 78:8) with both names and the nikah date.',
  ],
  [
    'H04',
    'Baby Birth Details Hoop',
    'hoops',
    'Name, date, time, weight and length, with a balloon, car or animal design.',
  ],
  [
    'H05',
    'Baby Name Hoop',
    'hoops',
    'One name with a rainbow, giraffe, elephant, sailing boat or space design.',
  ],
  [
    'H06',
    'Baby Footprints Hoop',
    'hoops',
    'Two tiny feet made of stitched flowers, with the baby’s name and birth date.',
  ],
  [
    'H07',
    'Butterfly Garden Name Hoop',
    'hoops',
    'A name above a row of wildflowers, with a butterfly overhead.',
  ],
  [
    'H08',
    'Initial Hoop',
    'hoops',
    'A single letter wound with flowers. Small, simple and good for a shelf or desk.',
  ],
  [
    'H09',
    'Home Sweet Home Hoop',
    'hoops',
    'The classic words inside a floral house outline, with a crochet-style edge.',
  ],
  [
    'H10',
    'میرا گھر (Mera Ghar) Hoop',
    'hoops',
    'Urdu lettering in a ring of bright flowers. Can also read آپی کا گھر or a name you choose.',
  ],
  ['H11', 'Tawakkul Hoop', 'hoops', 'توکل in Arabic, with “Trust and reliance in Allah’s plan” below.'],
  [
    'H12',
    'Hajj Mubarak Hoop',
    'hoops',
    'The Kaaba in black and gold thread, or a floral design with Urdu lettering.',
  ],
  ['H13', 'Best Mom Hoop', 'hoops', '“Best Mom Ever” or “Best Mama” with flowers in the colours you pick.'],
  [
    'H14',
    'Photo Memory Hoop',
    'hoops',
    'Your photo set in the fabric, with stitched flowers around it and a short message.',
  ],
  [
    'H15',
    'Doctor’s Hoop',
    'hoops',
    'A stethoscope and flowers with the doctor’s name. A thoughtful graduation gift.',
  ],
  ['H16', 'Sisters & Friends Hoop', 'hoops', 'Figures in fabric dresses, with a name above each one.'],
  ['T01', 'Wildflower Tote', 'tote-bags', 'Small flowers scattered over cream or black canvas.'],
  ['T02', 'Cactus Tote', 'tote-bags', 'Green cacti with pink blooms on cream canvas.'],
  ['T03', 'Monstera Leaf Tote', 'tote-bags', 'Two large leaves in green outline stitch.'],
  ['T04', '“I Need Some Space” Tote', 'tote-bags', 'Planets and stars in white thread on black canvas.'],
  [
    'T05',
    'Mama Tote',
    'tote-bags',
    'A mother and child’s hands in fine line stitch. Add the year she became Mama.',
  ],
  [
    'C01',
    'Embroidered Kurta',
    'clothing',
    'White embroidery at the neckline, cuffs and hem. Shown in green, purple and deep red. Made to your size.',
  ],
  ['G01', 'New Baby Gift Box', 'gift-boxes', 'A name hoop with soft baby items, in a ready-to-gift box.'],
  [
    'G02',
    'For Her Gift Box',
    'gift-boxes',
    'A floral or name hoop with self-care treats, packed in her favourite colours.',
  ],
  [
    'G03',
    'Eidi Basket',
    'gift-boxes',
    'A basket of treats and small gifts for children and teens, with an Eid card.',
  ],
  ['S01', 'Sweet Home Hoop, red border', 'hoops', ''],
  ['S02', 'Ramadan Gift Box', 'gift-boxes', ''],
  ['S03', '“With Hardship Comes Ease” Hoop', 'hoops', ''],
  ['S04', 'Eid al-Adha Sheep Hoop', 'hoops', ''],
  ['S05', 'Anniversary Names Hoop', 'hoops', ''],
  ['S06', 'Embroidered Bookmarks', 'gift-boxes', ''],
  ['S07', 'Christmas Name Hoop', 'hoops', ''],
  ['S08', 'Ramadan Mubarak Hoop', 'hoops', ''],
  ['S09', 'Birthday Name Hoop', 'hoops', ''],
  ['S10', 'Graduation Hoop', 'hoops', ''],
  ['S11', 'Welcome Back Haji Hoop', 'hoops', ''],
];
export const seedProducts = raw.map(([code, title, category, description]) => ({
  code,
  title,
  slug:
    code.toLowerCase() +
    '-' +
    title
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
  category,
  description,
  status: 'draft',
  price: null,
  images: [],
  options: [],
  personalizable: !['T01', 'T02', 'T03', 'T04'].includes(code),
}));
