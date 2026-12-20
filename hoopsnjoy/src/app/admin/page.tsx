import { requireAdmin } from '@/lib/security';
import Link from 'next/link';
import { db } from '@/lib/db';
import { Product, Order, CustomRequest, Outbox } from '@/lib/models';
export default async function Dashboard() {
  await requireAdmin();
  await db();
  const [drafts, bills, requests, failed] = await Promise.all([
    Product.countDocuments({ status: 'draft' }),
    Order.countDocuments({ status: 'BILL_CREATED' }),
    CustomRequest.countDocuments({ status: 'NEW' }),
    Outbox.countDocuments({ status: 'failed' }),
  ]);
  return (
    <>
      <h1 style={{ fontSize: '2.7rem' }}>Good to see you</h1>
      <p>Shop overview</p>
      <div className="grid cards-3">
        {[
          ['Product drafts', drafts, '/admin/products'],
          ['Bills awaiting confirmation', bills, '/admin/orders'],
          ['Custom requests', requests, '/admin/custom-requests'],
          ['Failed emails', failed, '/admin/messages'],
        ].map(([name, value, link]) => (
          <Link className="card card-body" key={String(name)} href={String(link)}>
            <h3>{name}</h3>
            <strong style={{ fontSize: '2rem' }}>{value}</strong>
          </Link>
        ))}
      </div>
      <div className="notice" style={{ marginTop: 30 }}>
        Before launch, add approved product prices and photos, verify payment and policy details, and set the
        shop WhatsApp number in Settings.
      </div>
    </>
  );
}
