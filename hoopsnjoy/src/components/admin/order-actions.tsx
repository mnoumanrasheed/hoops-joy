'use client';
import Link from 'next/link';
import { useState } from 'react';
export function OrderActions({ id }: { id: string }) {
  const [error, setError] = useState('');
  async function message() {
    const r = await fetch(`/api/admin/orders/${id}/message`);
    const x = await r.json();
    if (!r.ok) {
      setError(x.error);
      return;
    }
    window.open(x.url, '_blank', 'noopener,noreferrer');
  }
  return (
    <div className="button-row">
      <Link className="button secondary" href={`/admin/orders/${id}/work-slip`}>
        Print work slip
      </Link>
      <button className="secondary" onClick={message}>
        Send status on WhatsApp
      </button>
      <span className="error">{error}</span>
    </div>
  );
}
