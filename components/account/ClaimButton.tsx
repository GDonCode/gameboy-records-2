// components/account/ClaimButton.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ClaimButton({ level }: { level: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function claim() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/rewards/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Could not claim. Try again.');
        return;
      }
      router.refresh();
    } catch {
      setError('Could not claim. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={claim}
        disabled={busy}
        className="glass-btn px-3 py-1 text-[0.7em] tracking-[0.15em] disabled:opacity-60 cursor-pointer"
        style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
      >
        {busy ? 'CLAIMING…' : 'CLAIM'}
      </button>
      {error && (
        <span className="bg-[#0B0A07] px-1.5 py-0.5 text-[#F0A39C] text-[0.65em]" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {error}
        </span>
      )}
    </div>
  );
}