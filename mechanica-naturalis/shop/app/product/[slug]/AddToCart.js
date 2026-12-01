'use client';
import { useState } from 'react';
import { SIZES, FRAMES, priceFor } from '../../../lib/catalog';
export default function AddToCart({ slug }) {
  const [size, setSize] = useState('30x40'); const [frame, setFrame] = useState('none'); const [added, setAdded] = useState(false);
  const add = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const hit = cart.find((i) => i.slug === slug && i.size === size && i.frame === frame);
    hit ? hit.qty++ : cart.push({ slug, size, frame, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart)); setAdded(true);
  };
  return (<div>
    <select value={size} onChange={(e) => setSize(e.target.value)}>{Object.entries(SIZES).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}</select>
    <select value={frame} onChange={(e) => setFrame(e.target.value)}>{FRAMES.map((f) => <option key={f} value={f}>{f === 'none' ? 'Unframed' : `Framed – ${f}`}</option>)}</select>
    <p><strong>€{(priceFor(size, frame) / 100).toFixed(2)}</strong> incl. VAT</p>
    <button onClick={add}>Add to cart</button>{added && <p>Added ✓ <a href="/cart">Go to cart</a></p>}
  </div>);
}
