import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { seedProducts } from './catalogue';
import { db } from './db';
import { Product } from './models';
import { published } from './public';

export type Item = {
  code: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number | null;
  image: string;
  alt: string;
  illustration: boolean;
  personalizable: boolean;
  occasions: string[];
};

export const occasionPicks: Record<string, string[]> = {
  ramadan: ['H11', 'H10', 'G03'],
  eid: ['G03', 'H11', 'C01'],
  wedding: ['H01', 'H02', 'H03'],
  anniversary: ['H01', 'H14', 'H02'],
  birthday: ['H07', 'H08', 'G02', 'T01'],
  'new-baby': ['H04', 'H05', 'H06', 'G01'],
  'mothers-day': ['H13', 'T05', 'G02'],
  graduation: ['H15', 'H08'],
  'new-home': ['H09', 'H10', 'H07'],
  'hajj-umrah': ['H12', 'H11'],
  'thank-you': ['H08', 'H16', 'T01', 'T02'],
  christmas: ['H07', 'H08', 'G02'],
};
export const recipientPicks: Record<string, { label: string; codes: string[] }> = {
  couple: { label: 'A couple', codes: ['H01', 'H02', 'H03', 'H14', 'H09'] },
  baby: { label: 'A new baby', codes: ['H04', 'H05', 'H06', 'G01'] },
  mum: { label: 'Mum', codes: ['H13', 'T05', 'G02', 'H07'] },
  friend: { label: 'A friend or sister', codes: ['H16', 'H08', 'T01', 'T02', 'T03', 'T04', 'G02'] },
  home: { label: 'A family home', codes: ['H09', 'H10', 'H11', 'H12'] },
  graduate: { label: 'A graduate', codes: ['H15', 'H08'] },
  child: { label: 'A child', codes: ['H05', 'G03', 'H08', 'C01'] },
};

/** Owner photo in public/photos wins over the generated illustration. */
export function artFor(code: string) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp'])
    if (existsSync(join(process.cwd(), 'public', 'photos', `${code}.${ext}`)))
      return { image: `/photos/${code}.${ext}`, illustration: false };
  const drawing = `/art/${code}.jpg`;
  return {
    image: existsSync(join(process.cwd(), 'public', drawing)) ? drawing : '/art/sprig.svg',
    illustration: true,
  };
}

/** Extra views of a design: public/photos/CODE-2.jpg, CODE-3.jpg ... */
export function extraViews(code: string) {
  return [2, 3, 4]
    .map((n) => `/photos/${code}-${n}.jpg`)
    .filter((p) => existsSync(join(process.cwd(), 'public', p)));
}

async function archivedCodes() {
  try {
    await db();
    return new Set(
      (await Product.find({ status: 'archived' }).select('code').lean()).map((p) => String(p.code)),
    );
  } catch {
    return new Set<string>();
  }
}

/** Published products first, then the launch designs that do not have an approved price yet (never orderable). */
export async function catalogue(): Promise<Item[]> {
  const [live, archived] = await Promise.all([published(), archivedCodes()]);
  const liveItems: Item[] = live.map((p) => ({
    code: p.code,
    slug: p.slug,
    title: p.title,
    description: p.description,
    category: p.category,
    price: p.price,
    image: p.images[0].url,
    alt: p.images[0].alt || p.title,
    illustration: false,
    personalizable: p.personalizable,
    occasions: p.occasions || [],
  }));
  const taken = new Set(live.map((p) => p.code));
  const designs: Item[] = seedProducts
    .filter((p) => !p.code.startsWith('S') && !taken.has(p.code) && !archived.has(p.code))
    .map((p) => {
      const art = artFor(p.code);
      return {
        code: p.code,
        slug: p.slug,
        title: p.title,
        description: p.description,
        category: p.category,
        price: null,
        ...art,
        alt: art.illustration ? `Design illustration of ${p.title}` : p.title,
        personalizable: p.personalizable,
        occasions: Object.keys(occasionPicks).filter((o) => occasionPicks[o].includes(p.code)),
      };
    });
  return [...liveItems, ...designs];
}
