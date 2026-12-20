import { NextResponse } from 'next/server';
import { authenticator } from 'otplib';
import { db } from '@/lib/db';
import {
  Admin,
  Audit,
  CustomRequest,
  Discount,
  Exhibition,
  Order,
  Outbox,
  Product,
  Review,
  Settings,
} from '@/lib/models';
import { requireAdmin, sameOrigin, safeError, sign } from '@/lib/security';
import { statusMessage } from '@/lib/status-messages';
import { scheduleOrderMediaDeletion } from '@/lib/retention';
const model: Record<string, typeof Product> = {
  products: Product,
  orders: Order,
  'custom-requests': CustomRequest,
  reviews: Review,
  discounts: Discount,
  exhibitions: Exhibition,
};
const allowed: Record<string, string[]> = {
  products: [
    'code',
    'slug',
    'title',
    'description',
    'category',
    'occasions',
    'status',
    'personalizable',
    'price',
    'options',
    'images',
    'featured',
    'stockStatus',
  ],
  orders: ['status', 'tracking', 'paidAmount'],
  'custom-requests': ['status', 'quote'],
  reviews: ['status', 'displayName', 'consent'],
  discounts: ['code', 'percent', 'amount', 'minimum', 'maximumUses', 'startsAt', 'endsAt', 'active'],
  exhibitions: ['title', 'description', 'date', 'location', 'published'],
  settings: [
    'whatsapp',
    'email',
    'announcement',
    'deliveryFee',
    'freeDeliveryThreshold',
    'advancePercent',
    'paymentsVerified',
    'accounts',
    'policiesApproved',
    'pauseUntil',
    'calendar',
    'policies',
  ],
};
const transitions: Record<string, string[]> = {
  BILL_CREATED: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['ADVANCE_PAID', 'PAID', 'DESIGN_SENT', 'CANCELLED'],
  ADVANCE_PAID: ['DESIGN_SENT', 'STITCHING', 'CANCELLED'],
  DESIGN_SENT: ['APPROVED', 'CANCELLED'],
  APPROVED: ['STITCHING', 'CANCELLED'],
  STITCHING: ['BALANCE_DUE', 'CANCELLED'],
  BALANCE_DUE: ['PAID', 'DISPATCHED'],
  PAID: ['DISPATCHED'],
  DISPATCHED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};
async function mutate(
  req: Request,
  ctx: { params: Promise<{ section: string; id?: string[] }> },
  method: 'POST' | 'PATCH',
) {
  try {
    await sameOrigin();
    const user = await requireAdmin();
    await db();
    const { section, id = [] } = await ctx.params;
    if (!allowed[section]) throw new Error('Unknown section');
    const { data, code } = (await req.json()) as { data: Record<string, unknown>; code?: string };
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid record');
    const update = Object.fromEntries(Object.entries(data).filter(([k]) => allowed[section].includes(k)));
    if (user.role !== 'owner' && ['settings', 'discounts'].includes(section))
      throw new Error('Owner access required');
    if (section === 'settings') {
      const before = await Settings.findById('main').lean();
      const sensitive =
        JSON.stringify(before?.accounts || []) !==
          JSON.stringify(update.accounts || before?.accounts || []) ||
        Boolean(before?.paymentsVerified) !== Boolean(update.paymentsVerified ?? before?.paymentsVerified);
      if (sensitive) {
        const admin = await Admin.findOne({ email: user.email });
        if (!code || !authenticator.check(code, admin.totpSecret))
          throw new Error('Fresh authenticator code required for payment changes.');
      }
      if (
        update.deliveryFee != null &&
        (!Number.isInteger(update.deliveryFee) || Number(update.deliveryFee) < 0)
      )
        throw new Error('Delivery fee must be a nonnegative integer');
      if (
        update.advancePercent != null &&
        (!Number.isInteger(update.advancePercent) ||
          Number(update.advancePercent) < 0 ||
          Number(update.advancePercent) > 100)
      )
        throw new Error('Advance percent must be 0â€“100');
      await Settings.updateOne({ _id: 'main' }, { $set: update }, { upsert: true });
      await Audit.create({
        actor: user.email,
        action: 'settings.update',
        target: 'main',
        details: { fields: Object.keys(update), sensitive },
      });
      if (sensitive)
        await Outbox.create({
          kind: 'payment-settings-change',
          to: before?.email || process.env.BUSINESS_EMAIL || '',
          subject: 'Hoops & Joy payment settings changed',
          body: 'Payment account settings were changed. Verify them in admin.',
          status: 'pending',
        });
      return NextResponse.json({ ok: true });
    }
    const m = model[section];
    if (!m) throw new Error('Section is read only');
    if (
      section === 'products' &&
      update.status === 'published' &&
      (update.price == null ||
        !Array.isArray(update.images) ||
        !update.images.length ||
        (update.images as { url?: string; rightsApproved?: boolean }[]).some(
          (x) => !x.rightsApproved || !x.url?.startsWith('https://res.cloudinary.com/'),
        ))
    )
      throw new Error('A published product needs a price and rights-approved Cloudinary image.');
    if (section === 'orders') {
      if (!id[0]) throw new Error('Order ID required');
      const old = await Order.findById(id[0]);
      if (!old) throw new Error('Order not found');
      if (
        update.status &&
        update.status !== old.status &&
        !transitions[old.status]?.includes(String(update.status))
      )
        throw new Error('Invalid status transition');
      if (
        update.paidAmount != null &&
        (!Number.isInteger(update.paidAmount) ||
          Number(update.paidAmount) < 0 ||
          Number(update.paidAmount) > old.total)
      )
        throw new Error('Invalid paid amount');
      if (update.status) old.history.push({ at: new Date(), status: update.status, actor: user.email });
      Object.assign(old, update);
      await old.save();
      if (update.status === 'DELIVERED') await scheduleOrderMediaDeletion(String(old._id));
      if (update.status) {
        const billUrl =
          (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000') +
          '/bill/' +
          sign('bill:' + old.idempotency);
        const note = statusMessage(String(update.status), old.toObject(), billUrl);
        if (note && old.customer.email)
          await Outbox.create({
            kind: 'order-status',
            to: old.customer.email,
            subject: note.subject,
            body: note.body,
            status: 'pending',
          });
      }
      await Audit.create({
        actor: user.email,
        action: 'order.update',
        target: old.number,
        details: { fields: Object.keys(update) },
      });
      return NextResponse.json({ ok: true });
    }
    if (method === 'PATCH') {
      if (!id[0]) throw new Error('ID required');
      await m.findByIdAndUpdate(id[0], { $set: update }, { runValidators: true });
      await Audit.create({
        actor: user.email,
        action: `${section}.update`,
        target: id[0],
        details: { fields: Object.keys(update) },
      });
    } else {
      if (!['products', 'discounts', 'exhibitions'].includes(section))
        throw new Error('Creation unavailable');
      const item = await m.create(update);
      await Audit.create({
        actor: user.email,
        action: `${section}.create`,
        target: String(item._id),
        details: {},
      });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: safeError(e) }, { status: 400 });
  }
}
export async function POST(req: Request, ctx: { params: Promise<{ section: string; id?: string[] }> }) {
  return mutate(req, ctx, 'POST');
}
export async function PATCH(req: Request, ctx: { params: Promise<{ section: string; id?: string[] }> }) {
  return mutate(req, ctx, 'PATCH');
}
