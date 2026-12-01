import Link from 'next/link';
import { PRODUCTS } from '../lib/catalog';
export default function Home() {
  return (<>
    <h1>Where nature meets machine</h1>
    <p>Natural history plates reimagined in brass and clockwork. Museum-quality paper, framed or unframed, printed close to you.</p>
    <div className="grid">{PRODUCTS.map((p) => (
      <Link key={p.slug} href={`/product/${p.slug}`} className="card">
        <img src={p.image} alt={p.title} /><h3>{p.title}</h3><small>{p.series}</small>
      </Link>))}</div>
  </>);
}
