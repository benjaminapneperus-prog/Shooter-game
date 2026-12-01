import Stripe from 'stripe';
import { getProduct, SIZES, priceFor } from '../../../lib/catalog';
export async function POST(req) {
  if (!process.env.STRIPE_SECRET_KEY) return Response.json({ error: 'Payments not configured' }, { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { items } = await req.json();
  // Pris beregnes altid server-side fra kataloget – klientens priser bruges aldrig.
  const valid = (items || []).filter((i) => getProduct(i.slug) && priceFor(i.size, i.frame) && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 10);
  if (!valid.length || valid.length > 20) return Response.json({ error: 'Invalid cart' }, { status: 400 });
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: valid.map((i) => ({ quantity: i.qty, price_data: { currency: 'eur', unit_amount: priceFor(i.size, i.frame),
      product_data: { name: `${getProduct(i.slug).title} – ${SIZES[i.size].label}${i.frame === 'none' ? '' : ` framed (${i.frame})`}` } } })),
    metadata: { items: JSON.stringify(valid.map(({ slug, size, frame, qty }) => ({ slug, size, frame, qty }))) },
    shipping_address_collection: { allowed_countries: ['DK','SE','NO','DE','NL','BE','FR','GB','US','CA','AU','AT','FI','IE','IT','ES'] },
    shipping_options: [{ shipping_rate_data: { display_name: 'Standard (tracked)', type: 'fixed_amount', fixed_amount: { amount: 600, currency: 'eur' } } }],
    success_url: `${process.env.SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.SITE_URL}/cart`,
  });
  return Response.json({ url: session.url });
}
