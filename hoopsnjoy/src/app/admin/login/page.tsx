'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Login() {
  const [error, setError] = useState('');
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(f)),
    });
    const x = await r.json();
    if (r.ok) {
      router.push('/admin');
      router.refresh();
    } else setError(x.error || 'Login failed');
  }
  return (
    <div className="container section">
      <h1>Owner login</h1>
      <form className="form" onSubmit={submit}>
        <label>
          Email
          <input type="email" name="email" required autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" name="password" required autoComplete="current-password" />
        </label>
        <label>
          Authenticator code
          <input name="code" inputMode="numeric" pattern="[0-9]{6}" required />
        </label>
        <p className="error" role="alert">
          {error}
        </p>
        <button>Sign in</button>
      </form>
    </div>
  );
}
