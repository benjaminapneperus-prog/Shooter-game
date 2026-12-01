'use client';
import { useEffect, useState } from 'react';
import { getProduct, SIZES, priceFor } from '../../lib/catalog';
export default function Cart() {
  const [cart, setCart] = useState([]); const [busy, setBusy] = useState(false);
  useEffect(() => setCart(JSON.parse(localStorage.getItem('cart') || '[]')), []);
  const save = (c) => { setCart(c); localStorage.setItem('cart', JSON.stringify(c)); };
  const total = cart.reduce((s, i) => s + priceFor(i.size, i.frame) * i.qty, 0);
  const checkout = async () => {
    setBusy(true);
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart }) });
    const d = await r.json(); if (d.url) location.href = d.url; else { alert(d.error || 'Checkout failed'); setBusy(false); }
  };
  if (!cart.length) return <p>Your cart is empty.</p>;
  return (<div><h1>Cart</h1>
    {cart.map((i, n) => (<p key={n}>{getProduct(i.slug)?.title} – {SIZES[i.size].label}, {i.frame === 'none' ? 'unframed' : i.frame} × {i.qty}
      {' '}<a href="#" onClick={(e) => { e.preventDefault(); save(cart.filter((_, k) => k !== n)); }}>remove</a></p>))}
    <p><strong>Total €{(total / 100).toFixed(2)}</strong> incl. VAT. Shipping calculated at checkout.</p>
    <button disabled={busy} onClick={checkout}>{busy ? '…' : 'Checkout'}</button>
  </div>);
}
