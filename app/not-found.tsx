// app/not-found.tsx — shown for any address that doesn't exist.
import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import PageTitle from '@/components/PageTitle';
import Button from '@/components/ui/Button';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex flex-1 flex-col items-center justify-center gap-8 bg-ink px-4 py-24 text-center">
        <PageTitle tone="dark" ghost="404" kicker="Wrong track" subtitle="That page doesn’t exist or has moved.">
          Page not found
        </PageTitle>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">Back home</Button>
          <Button href="/shop" variant="outline">Shop</Button>
        </div>
      </section>
    </PageShell>
  );
}
