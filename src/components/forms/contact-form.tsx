'use client';
import { useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/public/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setStatus(r.ok ? 'Thank you. We have your message.' : 'Could not send your message. Please try again.');
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" required />
      </label>
      <label>
        Email or phone
        <input name="contact" required />
      </label>
      <label>
        Order number (if you have one)
        <input name="orderNumber" />
      </label>
      <label>
        Message
        <textarea name="message" minLength={10} required />
      </label>
      <button>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
