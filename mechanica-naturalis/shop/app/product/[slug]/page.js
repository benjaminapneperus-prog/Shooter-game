import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct } from '../../../lib/catalog';
import AddToCart from './AddToCart';
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const p = getProduct((await params).slug); return p ? { title: `${p.title} – Art Print | Mechanica Naturalis`, description: p.blurb } : {};
}
export default async function Product({ params }) {
  const p = getProduct((await params).slug); if (!p) notFound();
  return (<div className="pd">
    <img className="pimg" src={p.image} alt={p.title} />
    <div><h1>{p.title}</h1><p><em>{p.series}</em></p><p>{p.blurb}</p><AddToCart slug={p.slug} /></div>
  </div>);
}
