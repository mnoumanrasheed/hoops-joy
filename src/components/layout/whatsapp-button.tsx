'use client';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const [number, setNumber] = useState('');
  useEffect(() => {
    fetch('/api/public/settings')
      .then((r) => r.json())
      .then((x) => setNumber(x.whatsapp || ''))
      .catch(() => {});
  }, []);
  return number ? (
    <a
      className="float-wa"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp us"
      href={`https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent('Assalam o Alaikum! I have a question about Hoops & Joy.')}`}
    >
      <MessageCircle size={22} aria-hidden />
      <span>WhatsApp us</span>
    </a>
  ) : null;
}
