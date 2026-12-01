// components/shows/ShowsBoard.tsx
// The Shows page body: title, game-icon background, one row per show (or a "no shows booked" note) and the
// "Notify me" sign-up. Dates come from lib/shows.ts.
'use client';

import { useRef, useState } from 'react';
import PageTitle from '@/components/PageTitle';
import GameIconsBackground from '@/components/GameIconsBackground';
import Icon from '@/components/icons';
import type { Show } from '@/lib/shows';

const SEMI = "'Poppins_semibold', 'Poppins', sans-serif";
const BODY = "'Poppins', sans-serif";

function showLabel(status: Show['status']) {
  return status === 'sold-out' ? 'SOLD OUT' : status === 'announced' ? 'ON SALE SOON' : status === 'members-presale' ? 'MEMBERS PRESALE' : 'TICKETS';
}

/** Home layout: one card per show in a sideways scroll-snap rail, the next card peeking in. */
function ShowRail({ shows }: { shows: Show[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector('li');
    rail.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: 'smooth' });
  };
  return (
    <div className="relative w-full max-w-[1200px] mt-12">
      <ul
        ref={railRef}
        tabIndex={0}
        aria-label="Upcoming shows, scroll sideways"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory list-none p-0 m-0 px-1 pb-4 text-left [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-green"
      >
        {shows.map((show) => {
          const d = new Date(show.date);
          const day = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }).toUpperCase();
          const md = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).toUpperCase();
          const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${show.venue}, ${show.address}`)}`;
          const label = showLabel(show.status);
          const buyable = show.ticketUrl && (show.status === 'on-sale' || show.status === 'members-presale');
          return (
            <li key={`${show.date}-${show.city}`} className="panel-paper snap-start shrink-0 w-[78%] sm:w-[340px] flex flex-col gap-4 p-6">
              <span style={{ fontFamily: SEMI, letterSpacing: '0.14em', color: '#05652E' }}>{day}</span>
              <span className="text-ink text-[2.4rem] leading-none" style={{ fontFamily: SEMI }}>{md}</span>
              <span className="text-ink" style={{ fontFamily: SEMI, letterSpacing: '0.08em' }}>
                {show.city.toUpperCase()}, {show.country.toUpperCase()}
              </span>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="text-[0.9em] text-ink/70 underline underline-offset-4 hover:text-ink" style={{ fontFamily: BODY }}>
                {show.venue}
              </a>
              <div className="mt-auto pt-2">
                {buyable ? (
                  <a href={show.ticketUrl!} target="_blank" rel="noopener noreferrer" className="shows-notify-btn glass-btn glass-btn--green zoom-content justify-center" aria-label={`${label}: ${show.city} (opens in a new tab)`}>
                    <span>{label}</span>
                  </a>
                ) : (
                  <span style={{ fontFamily: SEMI, fontSize: '0.85em', letterSpacing: '0.14em', color: '#0B0A07', opacity: 0.6 }}>{label}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {shows.length > 1 && (
        <div className="mt-4 hidden justify-center gap-3 sm:flex">
          <button type="button" onClick={() => step(-1)} aria-label="Previous show" className="glass-btn glass-btn--quiet-dark zoom-content inline-flex h-11 w-11 items-center justify-center">
            <Icon name="arrow-right" className="w-4 h-4 rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next show" className="glass-btn glass-btn--quiet-dark zoom-content inline-flex h-11 w-11 items-center justify-center">
            <Icon name="arrow-right" className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function ShowRow({ show }: { show: Show }) {
  const d = new Date(show.date);
  const date = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }).toUpperCase();
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${show.venue}, ${show.address}`)}`;
  const label = showLabel(show.status);
  return (
    <li className="panel-ink flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 px-6 py-5 text-left">
      <span style={{ fontFamily: SEMI, letterSpacing: '0.14em', color: '#E2BA0A' }} className="sm:w-[150px] shrink-0">
        {date}
      </span>
      <span className="flex-1" style={{ fontFamily: BODY }}>
        <span className="block text-white" style={{ fontFamily: SEMI, letterSpacing: '0.08em' }}>
          {show.city.toUpperCase()}, {show.country.toUpperCase()}
        </span>
        <a href={directions} target="_blank" rel="noopener noreferrer" className="text-[0.9em] text-[#e8f5ec]/70 underline underline-offset-4 hover:text-white">
          {show.venue}
        </a>
      </span>
      {show.ticketUrl && (show.status === 'on-sale' || show.status === 'members-presale') ? (
        <a href={show.ticketUrl} target="_blank" rel="noopener noreferrer" className="shows-notify-btn glass-btn zoom-content justify-center" aria-label={`${label}: ${show.city} (opens in a new tab)`}>
          <span>{label}</span>
        </a>
      ) : (
        <span style={{ fontFamily: SEMI, fontSize: '0.85em', letterSpacing: '0.14em', color: '#e8f5ec', opacity: 0.6 }}>{label}</span>
      )}
    </li>
  );
}

/**
 * `page` is the /shows page body. `rail` is the Home section: a full-screen panel (the fixed header floats over its
 * top edge) whose dates scroll sideways.
 */
export default function ShowsBoard({ shows, layout = 'page' }: { shows: Show[]; layout?: 'page' | 'rail' }) {
  const rail = layout === 'rail';
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleNotify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setStatus({ type: 'success', message: data.message || 'You’re on the list!' });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`${rail ? 'paper-deep' : 'paper-ink'} relative overflow-hidden ${rail ? 'min-h-[100svh]' : 'flex-1 min-h-[calc(100svh-var(--header-h))]'}`}
    >
      <style>{`
        .shows-placeholder-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #E2BA0A;
          box-shadow: 4px 4px 0 #067F3A;
        }
        .shows-email-input {
          flex: 1 1 auto;
          min-width: 0;
          height: 48px;
          padding: 0 1rem;
          border: 2px solid rgba(245,245,245,0.4);
          border-radius: 0;
          outline: none;
          background: #15130F;
          color: #fff;
          font-family: 'Poppins', sans-serif;
          font-size: 0.9em;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .shows-email-input::placeholder { color: rgba(255,255,255,0.45); }
        .shows-email-input--light { background: #fff; color: #0B0A07; border-color: rgba(11,10,7,0.4); }
        .shows-email-input--light::placeholder { color: rgba(11,10,7,0.5); }
        .shows-email-input--light:focus { border-color: #067F3A; }
        .shows-email-input:focus {
          border-color: #E2BA0A;
        }
        /* Primary call to action: glass button. */
        .shows-notify-btn {
          font-family: 'Poppins_semibold', sans-serif;
          font-size: 0.9em;
          letter-spacing: 0.18em;
          display: inline-flex;
          align-items: center;
          padding: 0 22px;
          height: 48px;
          cursor: pointer;
          user-select: none;
          white-space: nowrap;
        }
        .shows-notify-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      {!rail && <GameIconsBackground />}

      <div
        className={`relative z-[1] flex flex-col items-center px-6 text-center ${
          rail ? 'min-h-[100svh] justify-center pt-[calc(var(--header-h)+2.5rem)] pb-16' : 'py-20'
        }`}
      >
        <PageTitle tone={rail ? 'light' : 'dark'} ghost="Live" className="w-full max-w-[900px]" {...(rail ? { as: 'h2' as const, id: 'shows-title' } : {})}>
          Shows
        </PageTitle>
        {shows.length > 0 ? (
          <>
            <p className="mt-5 max-w-[560px]" style={{ fontFamily: BODY, fontSize: '1.1em', color: rail ? '#0B0A07' : '#e8f5ec', lineHeight: 1.6, opacity: 0.8 }}>
              Upcoming dates. Playaz Club members get first access to tickets.
            </p>
            {rail ? (
              <ShowRail shows={shows} />
            ) : (
              <ul className="w-full max-w-[860px] mt-14 flex flex-col gap-3 list-none p-0">
                {shows.map((s) => (
                  <ShowRow key={`${s.date}-${s.city}`} show={s} />
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="mt-6 max-w-[560px]" style={{ fontFamily: BODY, fontSize: '1.1em', color: rail ? '#0B0A07' : '#e8f5ec', lineHeight: 1.6, opacity: 0.8 }}>
            No shows are booked right now.
          </p>
        )}

        {/* Email capture */}
        <div className="w-full max-w-[480px] mt-14">
          <p className="mt-0 mb-5" style={{ fontFamily: BODY, fontSize: '1.05em', color: rail ? '#0B0A07' : '#e8f5ec', opacity: 0.85, lineHeight: 1.6 }}>
            {shows.length > 0 ? 'Be the first to know when we announce a show near you.' : 'Join the list and you’ll be the first to know when the next show is announced.'}
          </p>
          <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="shows-email" className="sr-only">
              Email address
            </label>
            <input
              id="shows-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`shows-email-input ${rail ? 'shows-email-input--light' : ''}`}
            />
            <button type="submit" disabled={isSubmitting} className={`shows-notify-btn glass-btn zoom-content justify-center ${rail ? 'glass-btn--green' : ''}`}>
              <span>{isSubmitting ? 'SENDING…' : 'NOTIFY ME'}</span>
            </button>
          </form>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.4em]" style={{ fontFamily: BODY, fontSize: '0.85em', color: status.type === 'success' ? (rail ? '#05652E' : '#38B26A') : rail ? '#A3322A' : '#F0A39C' }}>
            {status.message}
          </p>
        </div>
      </div>
    </div>
  );
}
