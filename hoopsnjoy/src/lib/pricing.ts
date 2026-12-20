export type PriceItem = { price: number; quantity: number; personalizable?: boolean };
export function totals(items: PriceItem[], delivery: number, discount: number, advancePercent: number) {
  if (
    [...items.map((i) => i.price), delivery, discount, advancePercent].some(
      (n) => !Number.isInteger(n) || n < 0,
    )
  )
    throw new Error('Invalid price settings');
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  if (discount > subtotal) throw new Error('Discount exceeds subtotal');
  const total = subtotal - discount + delivery;
  const advance = items.some((i) => i.personalizable) ? Math.ceil((total * advancePercent) / 100) : total;
  return { subtotal, discount, delivery, total, advance, balance: total - advance };
}
export function formatRs(n: number) {
  return `Rs ${n.toLocaleString('en-PK')}`;
}
