import { requireAdmin } from '@/lib/security';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import {
  Product,
  Order,
  CustomRequest,
  Review,
  Discount,
  Exhibition,
  Contact,
  Newsletter,
  Media,
  Audit,
  Settings,
} from '@/lib/models';
import { AdminEditor } from '@/components/admin/admin-editor';
const sections: Record<string, { title: string; model: typeof Product }> = {
  products: { title: 'Products', model: Product },
  orders: { title: 'Orders', model: Order },
  'custom-requests': { title: 'Custom requests', model: CustomRequest },
  reviews: { title: 'Reviews', model: Review },
  media: { title: 'Media', model: Media },
  discounts: { title: 'Discounts', model: Discount },
  exhibitions: { title: 'Exhibitions', model: Exhibition },
  messages: { title: 'Messages', model: Contact },
  newsletter: { title: 'Newsletter', model: Newsletter },
  'audit-log': { title: 'Audit log', model: Audit },
};
export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const { section } = await params;
  await db();
  if (section === 'settings') {
    const s = await Settings.findById('main').lean();
    return (
      <>
        <h1>Settings</h1>
        <p>Owner approval is required before checkout opens.</p>
        <AdminEditor section="settings" initial={JSON.parse(JSON.stringify(s || {}))} />
      </>
    );
  }
  if (section === 'occasions')
    return (
      <>
        <h1>Occasions</h1>
        <p>Edit occasion dates and cutoffs in Settings. Product occasion tags are edited on each product.</p>
        <Link href="/admin/settings">Open settings →</Link>
      </>
    );
  if (section === 'analytics') {
    const count = await Order.countDocuments({ status: { $nin: ['BILL_CREATED', 'CANCELLED'] } });
    return (
      <>
        <h1>Analytics</h1>
        <p>Confirmed orders: {count}. Unconfirmed bills are not sales.</p>
      </>
    );
  }
  const config = sections[section];
  if (!config) notFound();
  const records = JSON.parse(
    JSON.stringify(await config.model.find().sort({ createdAt: -1 }).limit(200).lean()),
  ) as Record<string, unknown>[];
  return (
    <>
      <div className="bill-head">
        <h1 style={{ fontSize: '2.6rem' }}>{config.title}</h1>
        {['products', 'discounts', 'exhibitions'].includes(section) && (
          <Link className="button" href={`/admin/${section}/new`}>
            Add new
          </Link>
        )}
      </div>
      {!records.length ? (
        <p className="notice">Nothing here yet.</p>
      ) : (
        <div className="grid cards-3">
          {records.map((r, i) => (
            <Link className="card card-body" key={i} href={`/admin/${section}/${r._id}`}>
              <h3>
                {String(
                  r.title || r.number || r.code || r.email || r.name || r.action || r.publicId || 'Record',
                )}
              </h3>
              <p>{String(r.status || r.category || r.message || '')}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
