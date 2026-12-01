'use client';
// app/global-error.tsx — last resort when the root layout itself fails. Replaces the whole page, so it brings its own <html>.
import { useEffect } from 'react';

export default function GlobalError({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => {
    console.error('Global error:', error.digest ?? '', error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100dvh', display: 'grid', placeItems: 'center', background: '#0B0A07', color: '#F5F5F5', fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '2rem' }}>
        <div>
          <h1 style={{ color: '#E2BA0A', fontSize: '2rem', margin: '0 0 1rem' }}>Something went wrong</h1>
          <p style={{ color: '#B9B6AE', margin: '0 0 1.5rem' }}>Gameboy Records hit an unexpected error. Please try again.</p>
          <button onClick={() => unstable_retry()} style={{ background: '#E2BA0A', color: '#0B0A07', border: 0, padding: '0.9rem 1.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
