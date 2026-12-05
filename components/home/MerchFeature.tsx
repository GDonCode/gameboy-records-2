// components/home/MerchFeature.tsx
// Home page apparel feature: the first four pieces from the live shop catalogue (the same one the Shop page lists),
// each leading to its product page.
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import SectionTitle from '@/components/home/SectionTitle';
import MerchChains from '@/components/home/MerchChains';
import { getCatalog } from '@/lib/catalog';
import { SHOP_OPEN } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

export default async function MerchFeature() {
  const { products } = await getCatalog();
  // Three shirts only (tees first; if the catalogue has fewer than three tees, the next pieces fill in).
  const withImage = products.filter((p) => p.images[0]);
  const isTee = (name: string) => /\b(tee|t-shirt|shirt)\b/i.test(name);
  const pieces = [...withImage.filter((p) => isTee(p.name)), ...withImage.filter((p) => !isTee(p.name))].slice(0, 3);
  if (pieces.length === 0) return null;
  return (
    <section aria-labelledby="merch-title" className="relative overflow-hidden on-light paper-deep text-ink section-y">
      <div className="container-site max-w-[1560px]">
        <SectionTitle ghost="Merch" id="merch-title">
          Merch
        </SectionTitle>
        <div className="relative mt-10 mx-auto max-w-[1180px]">
          <ul inert data-chain-center className="list-none p-0 m-0 grid grid-cols-3 gap-3 md:gap-8 lg:gap-10">
            {pieces.map((p) => (
              <li key={p.id}>
                <Link href={`/shop/${p.slug}`} aria-label={p.name} className="zoom-media group flex flex-col h-full">
                  {/* A recessed well: no border, the edges are shaded as if the tile were cut into the page */}
                  <div className="relative aspect-square bg-white">
                    <Image src={p.images[0]} alt={p.name} fill sizes="(min-width: 1180px) 380px, 32vw" className="object-contain p-2 md:p-4" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 shadow-[inset_4px_4px_10px_rgba(11,10,7,0.35),inset_-4px_-4px_10px_rgba(11,10,7,0.25)]"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* Sign-up call to action: centred over the product photos and the chains (the canvas is z-10). */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-3">
            <div className="pointer-events-auto flex max-w-[min(92%,30rem)] flex-col items-center gap-3 md:gap-5 bg-paper/95 px-5 py-5 md:px-10 md:py-8 text-center shadow-[0_18px_40px_rgba(11,10,7,0.45)] backdrop-blur-sm">
              <p className="m-0 max-w-[36ch] text-[0.85rem] md:text-[1.05rem] leading-relaxed">
                {SHOP_OPEN ? 'The merch is here.' : 'Merch is coming soon.'} Sign up and get {WELCOME_DISCOUNT_PERCENT}% off the first drop.
              </p>
              <Button href="/account/login?mode=register" variant="green" size="lg">
                {SHOP_OPEN ? 'Sign up' : `Sign up, get ${WELCOME_DISCOUNT_PERCENT}% off`}
                <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Chained up: lies over the whole section and blocks the pieces; the sign-up block above stays on top. */}
      <MerchChains />
    </section>
  );
}
