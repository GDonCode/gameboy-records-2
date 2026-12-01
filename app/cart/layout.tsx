// app/cart/layout.tsx — the cart is closed along with the shop.
import { redirect } from 'next/navigation';
import { SHOP_OPEN } from '@/lib/site';

export default function CartLayout({ children }: { children: React.ReactNode }) {
  if (!SHOP_OPEN) redirect('/shop');
  return children;
}
