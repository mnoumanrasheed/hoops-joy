import { db } from './db';
import { Product, Review, Settings, Exhibition } from './models';
export async function published(filter: Record<string, unknown> = {}) {
  try {
    await db();
    return JSON.parse(
      JSON.stringify(
        await Product.find({
          status: 'published',
          price: { $ne: null },
          'images.0': { $exists: true },
          ...filter,
        })
          .sort({ featured: -1, createdAt: -1 })
          .lean(),
      ),
    ) as {
      code: string;
      slug: string;
      title: string;
      description: string;
      category: string;
      price: number;
      images: { url: string; alt: string }[];
      options: { key: string; label: string; values: { name: string; price: number }[] }[];
      personalizable: boolean;
      occasions: string[];
    }[];
  } catch {
    return [];
  }
}
export async function publicSettings() {
  try {
    await db();
    const s = await Settings.findById('main').lean();
    return s
      ? {
          whatsapp: s.whatsapp || '',
          email: s.email || '',
          announcement: s.announcement || '',
          calendar: s.calendar || [],
          deliveryFee: s.deliveryFee,
          freeDeliveryThreshold: s.freeDeliveryThreshold,
          policiesApproved: s.policiesApproved,
          policies: s.policies,
        }
      : null;
  } catch {
    return null;
  }
}
export async function approvedReviews() {
  try {
    await db();
    return JSON.parse(
      JSON.stringify(
        await Review.find({ status: 'approved', consent: true })
          .select('text displayName rating productCode')
          .limit(8)
          .lean(),
      ),
    ) as { text: string; displayName: string; rating: number }[];
  } catch {
    return [];
  }
}
export async function events() {
  try {
    await db();
    return JSON.parse(
      JSON.stringify(await Exhibition.find({ published: true }).sort({ date: 1 }).lean()),
    ) as { title: string; description: string; location: string; date: string }[];
  } catch {
    return [];
  }
}
