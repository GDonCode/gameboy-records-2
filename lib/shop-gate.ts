// lib/shop-gate.ts
// While the Merch shop is closed (see SHOP_OPEN in lib/site.ts) the cart, wishlist and checkout APIs refuse requests.
// The WooCommerce webhook is deliberately not gated, so orders already in flight are still recorded.
import { SHOP_OPEN } from '@/lib/site';

export function shopClosedResponse(): Response | null {
  return SHOP_OPEN ? null : Response.json({ error: 'The shop opens soon.' }, { status: 503 });
}
