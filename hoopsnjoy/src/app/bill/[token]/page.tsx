import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { Order, Settings } from '@/lib/models';
import { hash } from '@/lib/security';
import { formatRs } from '@/lib/pricing';
import { whatsappMessage } from '@/lib/orders';
import { BillActions } from '@/components/bill/bill-actions';
export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';
export default async function Bill({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[\w-]{40,50}$/.test(token)) notFound();
  await db();
  const [order, settings] = await Promise.all([
    Order.findOne({ tokenHash: hash(token) }).lean(),
    Settings.findById('main').lean(),
  ]);
  if (!order) notFound();
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const message = whatsappMessage(order as Parameters<typeof whatsappMessage>[0], `${site}/bill/${token}`);
  return (
    <div className="bill">
      <div className="bill-head">
        <div>
          <h2>HOOPS & JOY</h2>
          <p>EMBROIDERY · Sewing Happiness, Delivering with Love</p>
        </div>
        <div>
          <strong>Bill {order.number}</strong>
          <p>{new Date(order.createdAt).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' })}</p>
          <p>Revision {order.billRevision || 1}</p>
        </div>
      </div>
      <hr />
      <h1 style={{ fontSize: '2rem' }}>Your bill is ready, {String(order.customer.name).split(' ')[0]}</h1>
      <p>Send it to us on WhatsApp to confirm your order. We will reply with your finish date.</p>
      <div className="notice">
        <strong>UNPAID — Pending Hoops & Joy Confirmation</strong>
        <br />A bill alone is not a confirmed order.
      </div>
      <p>
        <strong>To:</strong> {order.customer.name}
        <br />
        {order.customer.city}
        <br />
        {order.customer.address}
        <br />
        {order.customer.phone}
      </p>
      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map(
            (
              i: {
                code: string;
                title: string;
                quantity: number;
                unitPrice: number;
                choices: Record<string, string>;
              },
              n: number,
            ) => (
              <tr key={n}>
                <td>
                  <strong>{i.title}</strong> ({i.code})
                  {Object.entries(i.choices).map(([k, v]) => (
                    <div key={k}>
                      <small>
                        {k}: <bdi>{v}</bdi>
                      </small>
                    </div>
                  ))}
                </td>
                <td>{i.quantity}</td>
                <td>{formatRs(i.unitPrice)}</td>
                <td>{formatRs(i.unitPrice * i.quantity)}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
      {order.giftNote && (
        <p>
          <strong>Gift note:</strong> <bdi>{order.giftNote}</bdi>
        </p>
      )}
      <div className="bill-total">
        <p>Subtotal: {formatRs(order.subtotal)}</p>
        <p>Discount: −{formatRs(order.discount || 0)}</p>
        <p>Delivery: {formatRs(order.delivery)}</p>
        <h3>Total: {formatRs(order.total)}</h3>
        <p>Advance due: {formatRs(order.advance)}</p>
        <p>Balance due: {formatRs(order.balance)}</p>
      </div>
      <p>Prices are held for 7 days from issue. Pay only after we confirm your order.</p>
      {settings?.paymentsVerified && settings.accounts?.length ? (
        <div className="notice">
          <h3>Payment details</h3>
          <p>Pay once we confirm. Send us the receipt on WhatsApp with your bill number.</p>
          {settings.accounts.map((a: { method: string; number: string; name: string }, n: number) => (
            <p key={n}>
              {a.method}: {a.number} · {a.name}
            </p>
          ))}
        </div>
      ) : (
        <p className="notice">Payment instructions will be shared by Hoops & Joy after confirmation.</p>
      )}
      {settings?.whatsapp ? (
        <BillActions message={message} number={settings.whatsapp} token={token} />
      ) : (
        <p className="notice">
          WhatsApp handoff is awaiting the shop number. Please contact the shop via Instagram with bill{' '}
          {order.number}.
        </p>
      )}
    </div>
  );
}
