import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Audit, Counter, CustomRequest, Order, Outbox, Settings } from '@/lib/models';
import { hash, requireAdmin, sameOrigin, sign } from '@/lib/security';
import { totals } from '@/lib/pricing';
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await sameOrigin();
    const user = await requireAdmin();
    await db();
    const { id } = await params;
    const request = await CustomRequest.findById(id);
    if (!request) throw new Error('Request not found');
    if (request.linkedOrder) throw new Error('This request already has a bill');
    if (!Number.isInteger(request.quote) || request.quote < 0) throw new Error('Set a valid quote first');
    const settings = await Settings.findById('main');
    if (!settings || settings.deliveryFee == null || !settings.whatsapp || !settings.policiesApproved)
      throw new Error('Checkout settings are incomplete');
    const delivery = settings.deliveryFee;
    const money = totals(
      [{ price: request.quote, quantity: request.quantity, personalizable: true }],
      delivery,
      0,
      settings.advancePercent ?? 50,
    );
    const year = new Date().getFullYear();
    const counter = await Counter.findOneAndUpdate(
      { _id: `bill-${year}` },
      { $inc: { value: 1 } },
      { upsert: true, new: true },
    );
    const number = `HJ-${year}-${String(counter.value).padStart(6, '0')}`;
    const idempotency = `custom:${id}`;
    const token = sign('bill:' + idempotency);
    const order = await Order.create({
      number,
      tokenHash: hash(token),
      idempotency,
      customer: { ...request.customer, address: 'Address to confirm with customer' },
      items: [
        {
          code: 'CUSTOM',
          title: request.itemType + ' custom embroidery',
          quantity: request.quantity,
          choices: { name: request.stitchText || '', description: request.description },
          unitPrice: request.quote,
          personalizable: true,
        },
      ],
      ...money,
      status: 'BILL_CREATED',
      history: [{ at: new Date(), status: 'BILL_CREATED', actor: user.email }],
    });
    request.linkedOrder = String(order._id);
    request.status = 'QUOTED';
    await request.save();
    await Audit.create({
      actor: user.email,
      action: 'custom-request.bill',
      target: request.number,
      details: { order: number },
    });
    await Outbox.create({
      kind: 'custom-bill',
      to: request.customer.email || '',
      subject: `Your quote ${number}`,
      body: `Your custom embroidery quote is ready: ${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/bill/${token}`,
      status: 'pending',
    });
    return NextResponse.json({ url: `/bill/${token}` });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Could not create bill' },
      { status: 400 },
    );
  }
}
