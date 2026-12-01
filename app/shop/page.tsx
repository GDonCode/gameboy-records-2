// app/shop/page.tsx — Shop (product grid with a filter sidebar, inside the site frame)
import type { Metadata } from 'next';
import { auth } from '@/auth';
import PageShell from '@/components/PageShell';
import PageTitle from '@/components/PageTitle';
import ProductGrid from '@/components/shop/ProductGrid';
import ClubPointsInfo from '@/components/shop/ClubPointsInfo';
import JsonLd from '@/components/JsonLd';
import { getCatalog } from '@/lib/catalog';
import { supabaseAdmin } from '@/lib/supabase-admin';
import Button from '@/components/ui/Button';
import { ARTIST, OG_IMAGE, SHOP_OPEN, SITE_URL } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

export const metadata: Metadata = {
  title: 'Shop',
  description: SHOP_OPEN
    ? `Limited apparel from ${ARTIST} and Gameboy Records. Tees and hoodies from the Rise Collection, made in small runs. Members earn Club Points on every order.`
    : `Gameboy Records merch is coming soon. Sign up and get ${WELCOME_DISCOUNT_PERCENT}% off the first drop.`,
  alternates: { canonical: '/shop' },
  openGraph: { url: '/shop', title: 'Shop | Gameboy Records', images: [OG_IMAGE] },
};

async function memberBalance(): Promise<{ signedIn: boolean; balance: number | null }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId || (session.user as { role?: string }).role !== 'user') return { signedIn: false, balance: null };
  const { data } = await supabaseAdmin.from('users').select('points_balance').eq('id', userId).maybeSingle();
  return { signedIn: true, balance: data?.points_balance ?? 0 };
}

function ComingSoon() {
  return (
    <PageShell>
      <section aria-label="Merch coming soon" className="flex flex-1 flex-col items-center justify-center gap-8 bg-ink px-4 py-24 text-center">
        <PageTitle tone="dark" ghost="Merch" kicker="Merch" subtitle="Limited runs. Playaz Club members hear first.">
          Coming soon
        </PageTitle>
        <p className="m-0 max-w-[44ch] text-mist">
          The shop isn’t open yet. Sign up free and get <strong className="text-gold">{WELCOME_DISCOUNT_PERCENT}% off</strong> your first order in the first drop.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/account/login?mode=register" variant="green" size="lg">Sign up, get {WELCOME_DISCOUNT_PERCENT}% off</Button>
          <Button href="/music" variant="outline" size="lg">Listen now</Button>
        </div>
      </section>
    </PageShell>
  );
}

export default async function ShopPage() {
  if (!SHOP_OPEN) return <ComingSoon />;
  const [catalog, member] = await Promise.all([getCatalog(), memberBalance().catch(() => ({ signedIn: false, balance: null }))]);
  const { products } = catalog;

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Rise Collection',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/shop/${p.slug}`, name: p.name })),
  };

  return (
    <PageShell>
      <JsonLd data={itemList} />
      <section aria-label="Products" className="on-light paper text-ink">
        <div className="mx-auto w-full max-w-[1180px] px-4 pt-12 pb-16 md:px-8 md:pt-16 md:pb-24">
          <PageTitle ghost="Shop" className="mb-10 md:mb-14">
            Rise Collection
          </PageTitle>

          {catalog.error ? (
            <p style={{ fontFamily: "'Poppins', sans-serif" }} className="py-16 text-center text-[15px] text-stone">
              {catalog.error}
            </p>
          ) : products.length === 0 ? (
            <p style={{ fontFamily: "'Poppins', sans-serif" }} className="py-16 text-center text-[15px] text-stone">
              The next drop is on its way. Playaz Club members hear first.
            </p>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </section>

      <ClubPointsInfo signedIn={member.signedIn} balance={member.balance} />
    </PageShell>
  );
}
