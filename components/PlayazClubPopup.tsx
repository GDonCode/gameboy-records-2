// components/PlayazClubPopup.tsx
// "Join the Playaz Club": a one-time invitation for signed-out visitors to create an account.
// It opens after the visitor has spent a little time on the site (20 seconds, or half a page of scrolling),
// never on account or cart pages, and not again for 30 days once dismissed or completed.
// Creating an account uses the same API as the account page and signs the new member straight in.
'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import { validateDisplayName, validateEmail, validateNewPassword } from '@/lib/account-validation';
import { CLUB_NAME, POINTS_NAME } from '@/lib/site';
import { SIGNUP_BONUS_POINTS, WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

const STORAGE_KEY = 'gbr_playaz_invite';
const SNOOZE_DAYS = 30;
const DELAY_MS = 20_000;
const EXCLUDED = /^\/(account|cart|karaoke|privacy|terms|shipping-returns)(\/|$)/;

function snoozed(): boolean {
  try {
    const until = Number(localStorage.getItem(STORAGE_KEY) || 0);
    return until > Date.now();
  } catch {
    return false;
  }
}

function snooze() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + SNOOZE_DAYS * 86_400_000));
  } catch {
    /* storage blocked: the popup may show again next visit, which is acceptable */
  }
}

export default function PlayazClubPopup() {
  const { status } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Decide when to invite.
  useEffect(() => {
    if (status !== 'unauthenticated' || EXCLUDED.test(pathname) || snoozed()) return;
    let fired = false;
    const show = () => {
      if (fired || snoozed()) return;
      fired = true;
      setOpen(true);
    };
    const timer = setTimeout(show, DELAY_MS);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.5) show();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [status, pathname]);

  // Native <dialog>: focus trap, Escape and the backdrop come for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.focus(); // start on the dialog itself, not the close button
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function dismiss() {
    snooze();
    setOpen(false);
  }

  if (status !== 'unauthenticated') return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={dismiss}
      onClick={(e) => {
        if (e.target === dialogRef.current) dismiss(); // click on the backdrop
      }}
      aria-labelledby="playaz-title"
      tabIndex={-1}
      className="outline-none m-auto w-[calc(100%-32px)] max-w-[460px] max-h-[calc(100dvh-32px)] overflow-y-auto p-0 bg-transparent text-paper backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:animate-fade-up"
    >
      <div className="paper-ink relative border border-paper/15 px-6 py-10 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85),inset_0_0_36px_rgba(0,0,0,0.55)] sm:px-10">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="zoom-content absolute top-2 right-2 inline-flex items-center justify-center w-11 h-11 text-mist hover:text-paper cursor-pointer"
        >
          <span>
            <Icon name="xmark" className="w-5 h-5" />
          </span>
        </button>

        <p className="eyebrow m-0 mb-3 text-gold">{CLUB_NAME}</p>
        <div className="ghost-title ghost-title--dark">
          <span className="ghost-title__ghost" aria-hidden="true">
            Club
          </span>
          <h2 id="playaz-title" className="relative m-0 display text-[2.6rem] sm:text-[3.25rem] text-gold [text-shadow:3px_3px_0_var(--color-green-deep)]">
            {WELCOME_DISCOUNT_PERCENT}% off
          </h2>
        </div>
        <p className="m-0 mt-3 text-[1.05rem] font-semibold text-paper">your first merch drop</p>
        <p className="m-0 mt-2 text-[0.95rem] leading-relaxed text-mist">Join free. First call on tickets, and {SIGNUP_BONUS_POINTS} {POINTS_NAME} to start.</p>

        <JoinForm
          onJoined={() => {
            snooze();
            setOpen(false);
            router.push('/account');
            router.refresh();
          }}
        />
        <p className="mt-5 mb-0 text-[0.85rem] text-mist">
          Already a member?{' '}
          <a href="/account/login" onClick={snooze} className="text-paper underline underline-offset-4">
            Sign in
          </a>
        </p>
        <p className="mt-3 mb-0 text-[0.72rem] leading-relaxed text-mist/80">
          By joining you agree to our{' '}
          <a href="/terms" className="underline underline-offset-2 hover:text-paper">Terms</a> and{' '}
          <a href="/privacy" className="underline underline-offset-2 hover:text-paper">Privacy Policy</a>.
          The {WELCOME_DISCOUNT_PERCENT}% applies to your first order in the first drop.
        </p>
      </div>
    </dialog>
  );
}

function JoinForm({ onJoined }: { onJoined: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = validateDisplayName(name);
    const m = validateEmail(email);
    const problem =
      ('error' in n && n.error) || ('error' in m && m.error) || validateNewPassword(password, 'value' in m ? m.value : undefined);
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError(null);
    const res = await fetch('/api/account/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password, displayName: name.trim() }),
    }).catch(() => null);
    if (!res) {
      setBusy(false);
      setError('Check your connection and try again.');
      return;
    }
    const data: { error?: string } = await res.json().catch(() => ({}));
    if (!res.ok) {
      setBusy(false);
      setError(data.error || 'We couldn’t create your account. Please try again.');
      return;
    }
    const signed = await signIn('user-credentials', { email: email.trim(), password, redirect: false }).catch(() => null);
    setBusy(false);
    if (!signed || signed.error) {
      window.location.href = '/account/login';
      return;
    }
    onJoined();
  }

  return (
    <form onSubmit={submit} className="mt-7 grid gap-3 text-left" noValidate>
      <label className="grid gap-1.5">
        <span className="eyebrow text-mist">Name</span>
        <input className="field" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={50} />
      </label>
      <label className="grid gap-1.5">
        <span className="eyebrow text-mist">Email</span>
        <input className="field" type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="grid gap-1.5">
        <span className="eyebrow text-mist">Password</span>
        <input
          className="field"
          type="password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          aria-describedby="playaz-password-hint"
        />
        <span id="playaz-password-hint" className="text-[0.75rem] text-mist">
          At least 8 characters.
        </span>
      </label>
      <p role="alert" className="m-0 min-h-[1.25em] text-[0.85rem] text-danger-light">
        {error ?? ''}
      </p>
      <Button type="submit" variant="green" size="lg" disabled={busy} className="w-full">
        {busy ? 'Creating your account' : `Join and get ${WELCOME_DISCOUNT_PERCENT}% off`}
      </Button>
    </form>
  );
}
