import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/security';
import { db } from '@/lib/db';
import { Order } from '@/lib/models';
export default async function WorkSlip({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  await db();
  const { id } = await params;
  const o = await Order.findById(id)
    .lean()
    .catch(() => null);
  if (!o) notFound();
  return (
    <div className="container section">
      <p className="no-print">Use your browser’s Print command to print this work slip.</p>
      <h1>Work slip · {o.number}</h1>
      <p>
        <strong>Status:</strong> {o.status}
        <br />
        <strong>Customer:</strong> {o.customer.name} · {o.customer.phone}
        <br />
        <strong>Dispatch city:</strong> {o.tracking?.dispatchCity || 'To be assigned'}
      </p>
      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Personalisation</th>
          </tr>
        </thead>
        <tbody>
          {o.items.map(
            (i: { title: string; quantity: number; choices: Record<string, string> }, n: number) => (
              <tr key={n}>
                <td>{i.title}</td>
                <td>{i.quantity}</td>
                <td>
                  {Object.entries(i.choices).map(([k, v]) => (
                    <p key={k}>
                      {k}: <bdi>{v}</bdi>
                    </p>
                  ))}
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
      <p>Work notes: {o.tracking?.notes || '—'}</p>
    </div>
  );
}
