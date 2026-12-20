'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { readCart } from '@/lib/cart';
export default function Checkout() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const f = new FormData(e.currentTarget);
    const id = localStorage.getItem('hj_checkout_id') || crypto.randomUUID();
    localStorage.setItem('hj_checkout_id', id);
    const body = {
      items: readCart().map(({ code, quantity, choices }) => ({ code, quantity, choices })),
      customer: {
        name: f.get('name'),
        phone: f.get('phone'),
        address: f.get('address'),
        city: f.get('city'),
        email: f.get('email'),
        notes: f.get('notes'),
      },
      giftNote: localStorage.getItem('hj_gift') || '',
      discountCode: localStorage.getItem('hj_discount') || '',
      accepted: f.get('accepted') === 'on',
      idempotency: id,
    };
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const out = await r.json();
      if (!r.ok) throw new Error(out.error);
      if (out.token) {
        localStorage.removeItem('hj_checkout_id');
        localStorage.removeItem('hj_cart_v1');
        window.dispatchEvent(new Event('hj-cart'));
        router.push('/bill/' + out.token);
      } else throw new Error('Bill already created. Please contact the shop with your details.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Please try again.');
      setBusy(false);
    }
  }
  return (
    <div className="container section">
      <h1>Where should we send it?</h1>
      <p>Your bill will be created before you choose to open WhatsApp. No payment is taken here.</p>
      <form className="form" onSubmit={submit}>
        <div className="form-row">
          <label>
            Full name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Mobile number
            <input name="phone" inputMode="tel" placeholder="0300 1234567" autoComplete="tel" required />
          </label>
        </div>
        <label>
          Delivery address
          <textarea name="address" autoComplete="street-address" required />
        </label>
        <div className="form-row">
          <label>
            City
            <input name="city" autoComplete="address-level2" required />
          </label>
          <label>
            Email (optional)
            <input name="email" type="email" autoComplete="email" />
          </label>
        </div>
        <label>
          Delivery notes (optional)
          <textarea name="notes" maxLength={300} />
        </label>
        <label className="check">
          <input name="accepted" type="checkbox" required /> I agree to the <Link href="/terms">Terms</Link>{' '}
          and the <Link href="/returns">Returns policy</Link>.
        </label>
        <p className="error" role="alert">
          {error}
        </p>
        <button disabled={busy}>{busy ? 'Creating your bill…' : 'Create my bill'}</button>
      </form>
    </div>
  );
}
