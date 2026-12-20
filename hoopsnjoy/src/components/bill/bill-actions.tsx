'use client';
import { useState } from 'react';
export function BillActions({ message, number, token }: { message: string; number: string; token: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="button-row no-print">
      <a
        className="button"
        target="_blank"
        rel="noreferrer"
        href={`https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`}
      >
        Send order on WhatsApp
      </a>
      <a className="button secondary" href={`/api/bill/${token}/pdf`}>
        Download bill (PDF)
      </a>
      <button className="secondary" onClick={() => window.print()}>
        Print
      </button>
      <button
        className="secondary"
        onClick={async () => {
          await navigator.clipboard.writeText(message);
          setCopied(true);
        }}
      >
        {copied ? 'Copied' : 'Copy order message'}
      </button>
    </div>
  );
}
