// components/account/QuestsPanel.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { getSongOfTheDay, PLATFORMS, recordSongStream } from '@/lib/song-of-the-day';
import { Card } from './Panel';
import type { AccountTab, QuestStatus } from './types';

const BODY = { fontFamily: "'Poppins', sans-serif" };
const SEMI = { fontFamily: "'Poppins_semibold', sans-serif" };

const BUTTON_CLASS =
  'glass-btn glass-btn--green px-4 py-2 text-[0.8em] tracking-[0.1em] disabled:opacity-60 cursor-pointer whitespace-nowrap';

export default function QuestsPanel({
  quests,
  email,
  onSelectTab,
}: {
  quests: QuestStatus[];
  email: string;
  onSelectTab: (tab: AccountTab) => void;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = quests.filter((q) => !q.done);
  const done = quests.filter((q) => q.done);
  const available = open.reduce((sum, q) => sum + q.points, 0);

  async function subscribe(quest: QuestStatus) {
    setBusyId(quest.id);
    setError(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        setError('Could not subscribe right now. Try again.');
        return;
      }
      router.refresh();
    } catch {
      setError('Could not subscribe right now. Try again.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 className="m-0 text-[1.5em] uppercase tracking-[0.03em] text-white [text-shadow:3px_3px_0_#0B0A07]" style={SEMI}>
          Missions
        </h2>
        <p className="m-0 text-[0.9em] text-white/85" style={BODY}>
          {available > 0
            ? `${available} pts up for grabs. Daily missions reset at midnight.`
            : 'All missions complete. Daily missions reset at midnight.'}
        </p>
      </div>

      {error && (
        <p className="m-0 border-2 border-[#0B0A07] bg-[#F3F1E6] px-3 py-2 text-[0.85em] text-[#A3322A]" style={BODY}>
          {error}
        </p>
      )}

      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {[...open, ...done].map((q) => (
          <li key={q.id}>
            <Card
              className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-5 ${q.done ? 'opacity-60 shadow-[4px_4px_0_rgba(11,10,7,0.5)]' : 'shadow-[5px_5px_0_#0B0A07]'}`}
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center border-[3px] border-[#0B0A07] ${
                  q.done ? 'bg-[#067F3A] text-white' : 'bg-[#E2BA0A] text-[#0B0A07]'
                }`}
                style={SEMI}
                aria-hidden="true"
              >
                {q.done ? <Check className="h-6 w-6" strokeWidth={3.5} /> : <span className="text-[1.05em]">+{q.points}</span>}
              </span>

              <div className="min-w-0 flex-1">
                <p className="m-0 flex flex-wrap items-center gap-x-2 text-[#0B0A07]" style={SEMI}>
                  {q.title}
                  {q.cadence === 'daily' && (
                    <span className="border-2 border-[#0B0A07] bg-[#0B0A07] px-1.5 py-0.5 text-[0.6em] leading-none tracking-[0.18em] text-[#E2BA0A]">
                      DAILY
                    </span>
                  )}
                </p>
                <p className="m-0 text-[0.85em] text-[#0B0A07]/75" style={BODY}>
                  {q.description}
                </p>
                {q.done && (
                  <p className="m-0 mt-1 text-[0.7em] tracking-[0.18em] text-[#05652E]" style={SEMI}>
                    {q.cadence === 'daily' ? 'DONE TODAY' : 'DONE'}
                  </p>
                )}
              </div>

              {!q.done && q.action.kind === 'tab' && (
                <button type="button" className={BUTTON_CLASS} style={BODY} onClick={() => onSelectTab((q.action as { tab: AccountTab }).tab)}>
                  {q.actionLabel}
                </button>
              )}
              {!q.done && q.action.kind === 'href' && (
                <Link href={q.action.href} className={BUTTON_CLASS} style={BODY}>
                  {q.actionLabel}
                </Link>
              )}
              {!q.done && q.action.kind === 'stream' && (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Listen on">
                  {PLATFORMS.map((p) => (
                    <a
                      key={p.id}
                      href={getSongOfTheDay().links[p.id]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Listen on ${p.label}`}
                      title={p.label}
                      onClick={() => recordSongStream(p.id).then((ok) => ok && router.refresh())}
                      className="flex h-11 w-11 items-center justify-center border-[3px] border-[#0B0A07] bg-[#067F3A] transition-colors hover:bg-[#05652E]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.icon} alt="" className="h-5 w-5 object-contain" />
                    </a>
                  ))}
                </div>
              )}
              {!q.done && q.action.kind === 'subscribe' && (
                <button type="button" className={BUTTON_CLASS} style={BODY} disabled={busyId === q.id} onClick={() => subscribe(q)}>
                  {busyId === q.id ? 'Subscribing…' : q.actionLabel}
                </button>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
