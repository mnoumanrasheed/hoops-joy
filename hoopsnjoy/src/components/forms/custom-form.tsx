'use client';
import { useState } from 'react';
export function CustomForm({
  itemType,
  description,
  stitch,
}: {
  itemType?: string;
  description?: string;
  stitch?: string;
}) {
  const [error, setError] = useState('');
  const [number, setNumber] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries([...f.entries()].filter(([k]) => k !== 'photos'));
    const body = new FormData();
    body.set('data', JSON.stringify(data));
    f.getAll('photos').forEach((x) => {
      if (x instanceof File && x.size) body.append('photos', x);
    });
    try {
      const r = await fetch('/api/custom-order', { method: 'POST', body });
      const out = await r.json();
      if (!r.ok) throw new Error(out.error);
      setNumber(out.number);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  }
  if (number)
    return (
      <div className="notice">
        <h2>Thank you. Your idea is with us.</h2>
        <p>Your request number is {number}. We will contact you with a price and date.</p>
      </div>
    );
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>
          What would you like?
          <select name="itemType" required defaultValue={itemType}>
            {['Hoop', 'Tote bag', 'Clothing', 'Gift box', 'Something else'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          What is it for?
          <input name="occasion" />
        </label>
      </div>
      <label>
        Describe your idea
        <textarea name="description" minLength={10} required rows={5} defaultValue={description} />
      </label>
      <label>
        Names, dates or words to stitch
        <textarea name="stitchText" dir="auto" defaultValue={stitch} />
      </label>
      <label>
        Add pictures (up to five JPG or PNG, 10 MB each)
        <input type="file" name="photos" accept="image/jpeg,image/png" multiple />
      </label>
      <small>
        Please share ideas for inspiration. We cannot copy another artist’s design or stitch company logos and
        cartoon characters.
      </small>
      <div className="form-row">
        <label>
          Size and colours
          <input name="sizeColours" />
        </label>
        <label>
          How many?
          <input name="quantity" type="number" min={1} defaultValue={1} required />
        </label>
      </div>
      <div className="form-row">
        <label>
          When do you need it?
          <input name="neededBy" type="date" required />
        </label>
        <label>
          Budget (Rs)
          <input name="budget" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required />
        </label>
        <label>
          WhatsApp number
          <input name="phone" placeholder="0300 1234567" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email (optional)
          <input name="email" type="email" />
        </label>
        <label>
          City
          <input name="city" required />
        </label>
      </div>
      <p role="alert" className="error">
        {error}
      </p>
      <button disabled={busy}>{busy ? 'Sending…' : 'Send my idea'}</button>
    </form>
  );
}
