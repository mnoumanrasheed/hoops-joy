'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CartItem, readCart, saveCart } from '@/lib/cart';
export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [gift, setGift] = useState('');
  const [discount, setDiscount] = useState('');
  useEffect(() => {
    const t = setTimeout(() => {
      setItems(readCart());
      setGift(localStorage.getItem('hj_gift') || '');
      setDiscount(localStorage.getItem('hj_discount') || '');
    }, 0);
    return () => clearTimeout(t);
  }, []);
  function change(next: CartItem[]) {
    setItems(next);
    saveCart(next);
  }
  return (
    <div className="container section">
      <h1>Your cart</h1>
      {!items.length ? (
        <div className="notice">
          <p>Your cart is empty. Let’s find something lovely to put in it.</p>
          <Link className="button" href="/shop">
            Start shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="grid cards-3">
            {items.map((i, index) => (
              <div className="card card-body" key={index}>
                <h3>{i.title}</h3>
                {Object.entries(i.choices).map(([k, v]) => (
                  <p key={k}>
                    <strong>{k}:</strong> <span dir="auto">{v}</span>
                  </p>
                ))}
                <label>
                  Quantity
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={i.quantity}
                    onChange={(e) =>
                      change(
                        items.map((x, n) =>
                          n === index
                            ? { ...x, quantity: Math.max(1, Math.min(20, Number(e.target.value))) }
                            : x,
                        ),
                      )
                    }
                  />
                </label>
                <button className="secondary" onClick={() => change(items.filter((_, n) => n !== index))}>
                  Remove
                </button>
                <Link href={'/product/' + i.slug}>Edit choices</Link>
              </div>
            ))}
          </div>
          <div className="form" style={{ marginTop: 30 }}>
            <label>
              This is a gift. Add a note
              <textarea
                maxLength={200}
                value={gift}
                onChange={(e) => {
                  setGift(e.target.value);
                  localStorage.setItem('hj_gift', e.target.value);
                }}
              />
            </label>
            <label>
              Have a code? · Apply
              <input
                value={discount}
                onChange={(e) => {
                  setDiscount(e.target.value);
                  localStorage.setItem('hj_discount', e.target.value);
                }}
              />
            </label>
            <p className="muted">
              Final prices and delivery are calculated securely when your bill is created.
            </p>
            <Link className="button" href="/checkout">
              Get my bill
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
