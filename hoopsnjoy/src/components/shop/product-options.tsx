'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addCart } from '@/lib/cart';
import type { PublicProduct } from '@/lib/types';
export function ProductOptions({ product: p }: { product: PublicProduct }) {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const price =
    p.price +
    p.options.reduce((n, o) => n + (o.values.find((v) => v.name === choices[o.key])?.price || 0), 0);
  function add() {
    if (p.personalizable && !choices.name?.trim()) {
      setError('Please enter the name to stitch.');
      return;
    }
    if (p.personalizable && !checked) {
      setError('Please check the spelling, then tick the box.');
      return;
    }
    addCart({ code: p.code, slug: p.slug, title: p.title, quantity, choices });
    router.push('/cart');
  }
  return (
    <div className="form">
      <h2>Make it yours</h2>
      <p>Please check the spelling. We stitch it exactly as you type it.</p>
      {p.personalizable && (
        <label>
          Name or words to stitch
          <input
            dir="auto"
            value={choices.name || ''}
            onChange={(e) => setChoices({ ...choices, name: e.target.value })}
            maxLength={60}
          />
        </label>
      )}
      {p.options.map((o) => (
        <label key={o.key}>
          {o.label}
          <select
            value={choices[o.key] || ''}
            onChange={(e) => setChoices({ ...choices, [o.key]: e.target.value })}
          >
            <option value="">Choose {o.label.toLowerCase()}</option>
            {o.values.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name}
                {v.price ? ` (+Rs ${v.price})` : ''}
              </option>
            ))}
          </select>
        </label>
      ))}
      <label>
        Anything else we should know?
        <textarea
          maxLength={300}
          value={choices.notes || ''}
          onChange={(e) => setChoices({ ...choices, notes: e.target.value })}
        />
      </label>
      <label>
        Quantity
        <input
          type="number"
          min={1}
          max={20}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Math.min(20, Number(e.target.value))))}
        />
      </label>
      {p.personalizable && (
        <label className="check">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} /> I have
          checked the spelling and dates.
        </label>
      )}
      <p className="price">Rs {price.toLocaleString('en-PK')}</p>
      <p className="error" role="alert">
        {error}
      </p>
      <button type="button" onClick={add}>
        Add to cart
      </button>
      <small>Each piece is made by hand, so yours may differ slightly from the photo.</small>
    </div>
  );
}
