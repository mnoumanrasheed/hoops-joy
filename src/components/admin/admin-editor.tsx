'use client';
import { useState } from 'react';
import { OrderActions } from '@/components/admin/order-actions';
import { useRouter } from 'next/navigation';
export function AdminEditor({
  section,
  id,
  initial,
}: {
  section: string;
  id?: string;
  initial: Record<string, unknown>;
}) {
  const [text, setText] = useState(JSON.stringify(initial, null, 2));
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  async function save() {
    try {
      const data = JSON.parse(text);
      const r = await fetch(`/api/admin/${section}${id && id !== 'new' ? '/' + id : ''}`, {
        method: id && id !== 'new' ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, code }),
      });
      const out = await r.json();
      if (!r.ok) throw new Error(out.error);
      router.push('/admin/' + section);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save');
    }
  }
  return (
    <div className="form">
      <p className="notice">
        Edit fields as JSON. Product prices are integer rupees; publish only after adding approved photos and
        prices. Sensitive settings need a fresh authenticator code.
      </p>
      <label>
        Record
        <textarea
          rows={22}
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ fontFamily: 'monospace', fontSize: 13 }}
        />
      </label>
      {section === 'settings' && (
        <label>
          Authenticator code (needed for payment account changes)
          <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" />
        </label>
      )}
      <p className="error" role="alert">
        {error}
      </p>
      <button onClick={save}>Save</button>
      {section === 'custom-requests' && id && id !== 'new' && (
        <button
          className="secondary"
          onClick={async () => {
            const r = await fetch('/api/admin/custom-requests/' + id + '/bill', { method: 'POST' });
            const x = await r.json();
            if (r.ok) router.push(x.url);
            else setError(x.error);
          }}
        >
          Create bill from saved quote
        </button>
      )}
      {section === 'orders' && id && id !== 'new' && <OrderActions id={id} />}
    </div>
  );
}
