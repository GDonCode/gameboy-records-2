// components/account/RedeemButton.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RedeemButton({ rewardId, name, cost }: { rewardId: string; name: string; cost: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function redeem() {
    if (!window.confirm(`Redeem ${name} for ${cost.toLocaleString('en-US')} Club Points?`)) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/rewards/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rewardId }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Could not redeem. Try again.');
        return;
      }
      router.refresh();
    } catch {
      setError('Could not redeem. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={redeem}
        disabled={busy}
        className="glass-btn px-3 py-1 text-[0.7em] tracking-[0.15em] disabled:opacity-60 cursor-pointer"
        style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
      >
        {busy ? 'REDEEMING…' : 'REDEEM'}
      </button>
      {error && (
        <span className="text-[#A3322A] text-[0.65em] text-center" role="alert" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {error}
        </span>
      )}
    </div>
  );
}
