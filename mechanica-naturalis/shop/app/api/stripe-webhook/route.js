import Stripe from 'stripe';
import { createPodOrder } from '../../../lib/pod';
export async function POST(req) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) { return new Response(`Bad signature: ${e.message}`, { status: 400 }); }
  if (event.type === 'checkout.session.completed') {
    const s = event.data.object;
    if (s.payment_status === 'paid') {
      await createPodOrder({
        orderId: s.id,
        shipping: { name: s.collected_information?.shipping_details?.name || s.customer_details.name,
          email: s.customer_details.email,
          address: s.collected_information?.shipping_details?.address || s.customer_details.address },
        items: JSON.parse(s.metadata.items),
      });
    }
  }
  return Response.json({ received: true });
}
