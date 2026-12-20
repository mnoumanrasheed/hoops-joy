import { describe, it, expect } from 'vitest';
import { totals } from '../src/lib/pricing';
import { whatsappMessage } from '../src/lib/orders';
describe('billing arithmetic', () => {
  it('rounds odd personalised advances and preserves total', () => {
    const m = totals([{ price: 101, quantity: 1, personalizable: true }], 20, 0, 50);
    expect(m.advance).toBe(61);
    expect(m.advance + m.balance).toBe(121);
  });
  it('does not trust a discount above subtotal', () =>
    expect(() => totals([{ price: 100, quantity: 1 }], 0, 101, 50)).toThrow());
  it('charges full due for ready-made', () => {
    const m = totals([{ price: 100, quantity: 2, personalizable: false }], 0, 0, 50);
    expect(m.advance).toBe(200);
    expect(m.balance).toBe(0);
  });
});
describe('WhatsApp', () =>
  it('preserves Unicode and limits line count', () => {
    const items = Array.from({ length: 7 }, (_, i) => ({
      quantity: 1,
      title: `Hoop ${i}`,
      choices: { name: 'فاطمہ' },
      unitPrice: 100,
    }));
    const message = whatsappMessage(
      {
        number: 'HJ-2026-000001',
        customer: { name: 'Ayesha', city: 'Lahore' },
        items,
        delivery: 0,
        total: 700,
        advance: 350,
      },
      'https://example.test/bill/secret',
    );
    expect(message).toContain('فاطمہ');
    expect(message).toContain('and 2 more');
    expect(message).not.toContain('Hoop 6');
  }));
