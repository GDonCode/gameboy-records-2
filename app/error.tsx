'use client';
// app/error.tsx — shown when something breaks while a page renders. The header and footer stay in place.
import { useEffect } from 'react';
import Button from '@/components/ui/Button';

export default function Error({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => {
    console.error('Page error:', error.digest ?? '', error);
  }, [error]);

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 bg-ink px-4 py-24 text-center text-paper">
      <p className="eyebrow m-0 text-gold">Something went wrong</p>
      <h1 className="display m-0 max-w-[18ch] text-[2.2rem] text-gold sm:text-[3rem]">We hit a snag</h1>
      <p className="m-0 max-w-md text-mist">That page didn’t load properly. Try again, or head back to the home page.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => unstable_retry()} variant="primary">Try again</Button>
        <Button href="/" variant="outline">Back home</Button>
      </div>
    </section>
  );
}
