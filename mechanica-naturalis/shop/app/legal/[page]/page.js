import { notFound } from 'next/navigation';
// UDKAST – udfyldes med CVR, adresse m.v. når enkeltmandsvirksomheden er registreret, og bør gennemgås juridisk.
const PAGES = {
  terms: ['Terms & Conditions', 'Seller: [NAME], CVR [CVR], [ADDRESS], Denmark. Prices include VAT. 14-day right of withdrawal from receipt. 2-year statutory warranty for defects. Complaints: Center for Klageløsning / EU ODR platform.'],
  privacy: ['Privacy Policy', 'We process name, address and email solely to fulfil your order, via Stripe (payment) and our print partner (production and shipping). Data controller: [NAME], CVR [CVR].'],
  shipping: ['Shipping & Returns', 'Prints are produced on demand close to you and ship within 2–5 business days with tracking. Damaged on arrival? Send a photo within 14 days and we reprint free of charge.'],
  contact: ['Contact', 'Email: [EMAIL] · [NAME], CVR [CVR], [ADDRESS], Denmark'],
};
export function generateStaticParams() { return Object.keys(PAGES).map((page) => ({ page })); }
export default async function Legal({ params }) {
  const p = PAGES[(await params).page]; if (!p) notFound();
  return (<><h1>{p[0]}</h1><p>{p[1]}</p></>);
}
