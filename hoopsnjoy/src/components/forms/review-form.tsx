'use client';
import { useState } from 'react';
export function ReviewForm() {
  const [result, setResult] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      ...Object.fromEntries(f),
      rating: Number(f.get('rating')),
      consent: f.get('consent') === 'on',
    };
    const r = await fetch('/api/public/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const out = await r.json();
    setResult(r.ok ? 'Thank you. Your review is awaiting approval.' : out.error);
  }
  return (
    <form className="form" onSubmit={submit}>
      <h2>Leave a review</h2>
      <p>For delivered orders only. Your review is checked before publication.</p>
      <div className="form-row">
        <label>
          Order number
          <input name="orderNumber" required />
        </label>
        <label>
          Mobile number
          <input name="phone" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Product code
          <input name="productCode" required />
        </label>
        <label>
          Rating
          <select name="rating">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} stars
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Name to display
        <input name="displayName" required />
      </label>
      <label>
        Your review
        <textarea name="text" minLength={10} maxLength={1000} required />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required /> I agree to show this review and display name
        publicly.
      </label>
      <button>Submit review</button>
      <p role="status">{result}</p>
    </form>
  );
}
