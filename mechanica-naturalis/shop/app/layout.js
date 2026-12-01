import './globals.css';
import Link from 'next/link';
export const metadata = {
  title: 'Mechanica Naturalis – Art prints where nature meets machine',
  description: 'Museum-quality art posters: natural history studies built from brass clockwork. Framed and unframed, shipped worldwide.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body>
      <header className="hdr"><Link href="/" className="logo">MECHANICA NATURALIS</Link><Link href="/cart">Cart</Link></header>
      <main>{children}</main>
      <footer className="ftr">
        <Link href="/legal/terms">Terms</Link> · <Link href="/legal/privacy">Privacy</Link> · <Link href="/legal/shipping">Shipping & returns</Link> · <Link href="/legal/contact">Contact</Link>
      </footer>
    </body></html>
  );
}
