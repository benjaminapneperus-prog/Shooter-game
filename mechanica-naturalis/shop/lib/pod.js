// Opretter produktionsordre hos Prodigi. Uden nøgle: dry-run (logges kun).
import { SIZES } from './catalog';

export async function createPodOrder({ orderId, shipping, items }) {
  const payload = {
    merchantReference: orderId,
    shippingMethod: 'Standard',
    recipient: {
      name: shipping.name,
      email: shipping.email,
      address: {
        line1: shipping.address.line1, line2: shipping.address.line2 || undefined,
        postalOrCode: shipping.address.postal_code, countryCode: shipping.address.country,
        townOrCity: shipping.address.city, stateOrCounty: shipping.address.state || undefined,
      },
    },
    items: items.map((i) => {
      const s = SIZES[i.size];
      return {
        sku: i.frame === 'none' ? s.sku : s.frameSku,
        copies: i.qty,
        sizing: 'fillPrintArea',
        attributes: i.frame === 'none' ? {} : { color: i.frame },
        assets: [{ printArea: 'default', url: `${process.env.SITE_URL}/print/${i.slug}.png` }],
      };
    }),
  };
  if (!process.env.PRODIGI_API_KEY) {
    console.log('[POD dry-run]', JSON.stringify(payload));
    return { dryRun: true, payload };
  }
  const base = process.env.PRODIGI_ENV === 'live'
    ? 'https://api.prodigi.com/v4.0' : 'https://api.sandbox.prodigi.com/v4.0';
  const res = await fetch(`${base}/Orders`, {
    method: 'POST',
    headers: { 'X-API-Key': process.env.PRODIGI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Prodigi ${res.status}: ${await res.text()}`);
  return res.json();
}
