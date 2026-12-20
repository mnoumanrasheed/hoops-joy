'use client';
import { useState } from 'react';

export function NewsletterForm() {
  const [state, setState] = useState('');
  return (
    <form
      className="newsletter"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = (new FormData(form).get('email') || '').toString();
        const r = await fetch('/api/public/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        setState(r.ok ? 'You are on the list. Thank you!' : 'Please try again later.');
        if (r.ok) form.reset();
      }}
    >
      <label htmlFor="newsletter-email">Be first to see new designs</label>
      <div>
        <input id="newsletter-email" name="email" type="email" placeholder="Email address" required />
        <button>Sign up</button>
      </div>
      <small>New collections and Eid order deadlines, by email. Unsubscribe any time.</small>
      <p role="status">{state}</p>
    </form>
  );
}
