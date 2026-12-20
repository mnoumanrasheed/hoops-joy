export const dynamic = 'force-dynamic';
import type { MetadataRoute } from 'next';
import { categories, occasions } from '@/lib/catalogue';
import { published } from '@/lib/public';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const root = process.env.NEXT_PUBLIC_SITE_URL || 'https://hoopsnjoy.com';
  const paths = [
    '',
    'shop',
    'custom-order',
    'reviews',
    'about',
    'exhibitions',
    'faq',
    'contact',
    'delivery',
    'returns',
    'privacy',
    'terms',
    ...categories.map((x) => 'shop/' + x.slug),
    ...occasions.map((x) => 'occasion/' + x[0]),
    ...(await published()).map((x) => 'product/' + x.slug),
  ];
  return paths.map((p) => ({ url: `${root}/${p}`, lastModified: new Date() }));
}
