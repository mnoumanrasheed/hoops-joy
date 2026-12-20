import { db } from './db';
import { Counter, Discount, Order, Outbox, Product, Settings } from './models';
import { checkout, graphemes } from './validation';
import { hash, sign } from './security';
import { totals } from './pricing';
export async function createOrder(input: unknown) {
  const data = checkout.parse(input);
  await db();
  const existing = await Order.findOne({ idempotency: data.idempotency }).lean();
  if (existing) return { token: sign('bill:' + data.idempotency), existing: true };
  const settings = await Settings.findById('main').lean();
  if (!settings || settings.deliveryFee == null || !settings.whatsapp || !settings.policiesApproved)
    throw new Error('Checkout is awaiting owner configuration. Please send a custom request.');
  if (settings.pauseUntil && new Date(settings.pauseUntil) > new Date())
    throw new Error('New orders are temporarily paused.');
  const products = await Product.find({
    code: { $in: data.items.map((i) => i.code) },
    status: 'published',
  }).lean();
  const lines = data.items.map((line) => {
    const p = products.find((x) => x.code === line.code);
    if (!p || p.price == null || !p.images?.length || p.stockStatus === 'sold-out')
      throw new Error(`${line.code} is not available.`);
    for (const [key, value] of Object.entries(line.choices)) {
      if (key === 'name') {
        if (!p.personalizable || !value.trim()) throw new Error('Please enter the name to stitch.');
        if (value.split('\n').some((line) => graphemes(line) > 30))
          throw new Error('Use no more than 30 characters per line.');
        continue;
      }
      if (key === 'notes') {
        if (value.length > 300) throw new Error('Notes are too long');
        continue;
      }
      const option = (p.options as { key: string; values: { name: string; price: number }[] }[]).find(
        (o) => o.key === key,
      );
      if (!option || !option.values.some((v) => v.name === value))
        throw new Error('Product options have changed. Please review your cart.');
    }
    if (p.personalizable && !line.choices.name) throw new Error('Please enter the name to stitch.');
    const surcharge = Object.entries(line.choices).reduce((sum, [key, value]) => {
      const option = (p.options as { key: string; values: { name: string; price: number }[] }[]).find(
        (o) => o.key === key,
      );
      return sum + (option?.values.find((v) => v.name === value)?.price || 0);
    }, 0);
    return {
      code: p.code,
      title: p.title,
      quantity: line.quantity,
      choices: line.choices,
      unitPrice: p.price + surcharge,
      personalizable: p.personalizable,
    };
  });
  let discount = 0;
  let discountDoc = null;
  if (data.discountCode) {
    discountDoc = await Discount.findOne({ code: data.discountCode.toUpperCase(), active: true });
    if (
      !discountDoc ||
      (discountDoc.startsAt && discountDoc.startsAt > new Date()) ||
      (discountDoc.endsAt && discountDoc.endsAt < new Date()) ||
      (discountDoc.maximumUses != null && discountDoc.uses >= discountDoc.maximumUses)
    )
      throw new Error('That code is not valid or has expired.');
    const gross = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
    if (gross < (discountDoc.minimum || 0)) throw new Error('That code is not valid or has expired.');
    discount = Math.min(gross, discountDoc.amount || Math.floor((gross * (discountDoc.percent || 0)) / 100));
  }
  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
  const delivery =
    settings.freeDeliveryThreshold != null && subtotal - discount >= settings.freeDeliveryThreshold
      ? 0
      : settings.deliveryFee;
  const money = totals(
    lines.map((l) => ({ price: l.unitPrice, quantity: l.quantity, personalizable: l.personalizable })),
    delivery,
    discount,
    settings.advancePercent ?? 50,
  );
  const counter = await Counter.findOneAndUpdate(
    { _id: `bill-${new Date().getFullYear()}` },
    { $inc: { value: 1 } },
    { upsert: true, new: true },
  );
  const number = `HJ-${new Date().getFullYear()}-${String(counter.value).padStart(6, '0')}`;
  const privateToken = sign('bill:' + data.idempotency);
  try {
    await Order.create({
      number,
      tokenHash: hash(privateToken),
      idempotency: data.idempotency,
      customer: data.customer,
      items: lines,
      ...money,
      status: 'BILL_CREATED',
      giftNote: data.giftNote,
      discountCode: data.discountCode?.toUpperCase(),
      history: [{ at: new Date(), status: 'BILL_CREATED' }],
    });
    if (discountDoc) await Discount.updateOne({ _id: discountDoc._id }, { $inc: { uses: 1 } });
    await Outbox.create({
      kind: 'bill-created',
      to: settings.email || process.env.BUSINESS_EMAIL || '',
      subject: `New bill ${number}`,
      body: `New bill ${number} awaits confirmation.`,
      status: 'pending',
    });
    return { token: privateToken, existing: false };
  } catch (e) {
    if ((e as { code?: number }).code === 11000)
      throw new Error('This bill was already created. Please contact us with your order details.');
    throw e;
  }
}
export function whatsappMessage(
  order: {
    number: string;
    customer: { name: string; city: string };
    items: { quantity: number; title: string; choices: Record<string, string>; unitPrice: number }[];
    delivery: number;
    total: number;
    advance: number;
  },
  billUrl: string,
) {
  const lines = order.items
    .slice(0, 5)
    .map(
      (i) =>
        `${i.quantity} x ${i.title}${i.choices.name ? ', ' + i.choices.name : ''}, Rs ${i.unitPrice * i.quantity}`,
    );
  if (order.items.length > 5) lines.push(`and ${order.items.length - 5} more, see bill`);
  return [
    'Assalam o Alaikum! I would like to confirm my order.',
    `Bill no: ${order.number}`,
    `Name: ${order.customer.name}`,
    `City: ${order.customer.city}`,
    ...lines,
    `Delivery: Rs ${order.delivery}`,
    `Total: Rs ${order.total}`,
    `Advance: Rs ${order.advance}`,
    `View bill: ${billUrl}`,
  ].join('\n');
}
