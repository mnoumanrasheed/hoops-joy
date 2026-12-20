'use client';
import { useState } from 'react';

export function TrackForm() {
  const [result, setResult] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/public/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const out = await r.json();
    setResult(
      r.ok
        ? `Status: ${out.status}${out.trackingNumber ? ` · Tracking: ${out.trackingNumber}` : ''}`
        : out.error,
    );
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>
        Order number
        <input name="number" placeholder="HJ-2026-000001" required />
      </label>
      <label>
        Mobile number
        <input name="phone" placeholder="0300 1234567" required />
      </label>
      <button>Track order</button>
      <p role="status">{result}</p>
    </form>
  );
}
