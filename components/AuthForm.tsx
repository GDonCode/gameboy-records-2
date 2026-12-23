// components/AuthForm.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: Record<string, unknown>) => void;
          prompt: () => void;
          cancel: () => void;
          renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

type Mode = 'signin' | 'register';
type FieldKey = 'signInEmail' | 'signInPassword' | 'displayName' | 'registerEmail' | 'registerPassword' | 'registerConfirmPassword';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value: string): string | null {
  if (!value.trim()) return 'Enter your email.';
  if (value.trim().length > 254 || !EMAIL_RE.test(value.trim())) return 'Enter a valid email address.';
  return null;
}

export default function AuthForm({ initialMode = 'signin' }: { initialMode?: Mode }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);

  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInNotice, setSignInNotice] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirm, setShowRegisterConfirm] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const markTouched = (key: FieldKey) => setTouched((t) => ({ ...t, [key]: true }));

  const fieldErrors: Record<FieldKey, string | null> = {
    signInEmail: validateEmail(signInEmail),
    signInPassword: signInPassword ? null : 'Enter your password.',
    displayName: !displayName.trim()
      ? 'Enter a display name.'
      : displayName.trim().length > 50
        ? 'Display name must be 50 characters or fewer.'
        : null,
    registerEmail: validateEmail(registerEmail),
    registerPassword: !registerPassword
      ? 'Create a password.'
      : registerPassword.length < 8
        ? 'Password must be at least 8 characters.'
        : new TextEncoder().encode(registerPassword).length > 72
        ? 'Password is too long. Try a shorter one.'
          : null,
    registerConfirmPassword: !registerConfirmPassword
      ? 'Confirm your password.'
      : registerConfirmPassword !== registerPassword
        ? 'Passwords do not match.'
        : null,
  };
  const shownError = (key: FieldKey) => (touched[key] ? fieldErrors[key] : null);
  const fieldProps = (key: FieldKey) => {
    const error = shownError(key);
    return {
      onBlur: () => markTouched(key),
      'aria-invalid': !!error,
      'aria-describedby': error ? `acct-err-${key}` : undefined,
      className: `acct-input${error ? ' is-invalid' : ''}`,
    };
  };
  const renderFieldError = (key: FieldKey) => {
    const error = shownError(key);
    return error ? (
      <div id={`acct-err-${key}`} className="acct-field-error" role="alert">
        {error}
      </div>
    ) : null;
  };

    const renderPasswordToggle = (visible: boolean, onToggle: () => void, label = 'password') => (
    <button
      type="button"
      className="acct-pw-toggle"
      onClick={onToggle}
      onMouseDown={(e) => e.preventDefault()}
      aria-label={`${visible ? 'Hide' : 'Show'} ${label}`}
      aria-pressed={visible}
    >
      {visible ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-7-11-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );
  const googleSignInBtnRef = useRef<HTMLDivElement>(null);
  const googleRegisterBtnRef = useRef<HTMLDivElement>(null);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (fieldErrors.signInEmail || fieldErrors.signInPassword) {
      setTouched((t) => ({ ...t, signInEmail: true, signInPassword: true }));
      return;
    }
    setIsSigningIn(true);
    setSignInError(null);
    setSignInNotice(null);

    const res = await signIn('user-credentials', {
      email: signInEmail.trim(),
      password: signInPassword,
      redirect: false,
    }).catch(() => null);

    setIsSigningIn(false);

    if (res === null) {
      setSignInError('Something went wrong. Check your connection and try again.');
      return;
    }

    if (res?.error) {
      setSignInError('Invalid email or password.');
      return;
    }

    router.push('/account');
    router.refresh();
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      fieldErrors.displayName ||
      fieldErrors.registerEmail ||
      fieldErrors.registerPassword ||
      fieldErrors.registerConfirmPassword
    ) {
      setTouched((t) => ({
        ...t,
        displayName: true,
        registerEmail: true,
        registerPassword: true,
        registerConfirmPassword: true,
      }));
      return;
    }
    setIsRegistering(true);
    setRegisterError(null);

    const res = await fetch('/api/account/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: registerEmail.trim(),
        password: registerPassword,
        displayName: displayName.trim(),
      }),
    }).catch(() => null);

    if (!res) {
      setIsRegistering(false);
      setRegisterError('Something went wrong. Check your connection and try again.');
      return;
    }

    const data: { error?: string } = await res.json().catch(() => ({}));

    if (!res.ok) {
      setIsRegistering(false);
      setRegisterError(data.error || 'Registration failed. Please try again.');
      return;
    }

    const signInRes = await signIn('user-credentials', {
      email: registerEmail.trim(),
      password: registerPassword,
      redirect: false,
    }).catch(() => null);
    setIsRegistering(false);

    if (!signInRes || signInRes.error) {
      setSignInEmail(registerEmail);
      setSignInNotice('Account created. Sign in to continue.');
      setMode('signin');
      return;
    }

    router.push('/account');
    router.refresh();
  };

  const handleGoogleCredential = async (response: { credential?: string }) => {
    if (!response.credential) return;
    setSignInError(null);
    setSignInNotice(null);

    const res = await signIn('google-onetap', { credential: response.credential, redirect: false }).catch(() => null);

    if (!res || res.error) {
      setMode('signin');
      setSignInError('Google sign-in failed. Try again or use your email.');
      return;
    }

    router.push('/account');
    router.refresh();
  };

  const startGoogleOneTap = () => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleGoogleCredential,
      context: 'signin',
      cancel_on_tap_outside: false,
      use_fedcm_for_prompt: true,
    });
   const buttonOptions = {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      shape: 'pill',
      logo_alignment: 'left',
      width: 280,
    };
    if (googleSignInBtnRef.current) {
      window.google.accounts.id.renderButton(googleSignInBtnRef.current, { ...buttonOptions, text: 'signin_with' });
    }
    if (googleRegisterBtnRef.current) {
      window.google.accounts.id.renderButton(googleRegisterBtnRef.current, { ...buttonOptions, text: 'signup_with' });
    }
  };

  useEffect(() => {
    return () => window.google?.accounts.id.cancel();
  }, []);

  return (
    <>
      <style>{`
        .acct-wrap {
          position: relative;
          flex-shrink: 0;
          min-height: calc(100svh - var(--header-h) - 160px);
          display: flex;
          padding: 24px 16px;
          background-color: #0B0A07;
          background-image: var(--grain-dark);
          background-size: 320px 320px;
        }
        .acct-inner {
          position: relative;
          z-index: 1;
          margin: auto;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }
        .acct-toggle {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: 100%;
          max-width: 380px;
          padding: 4px;
          background: #FFFFFF url('/brand/paper-texture.webp');
          border: 1px solid rgba(6,127,58,0.3);
          border-radius: 999px;
        }
        .acct-toggle-thumb {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 4px;
          width: calc(50% - 4px);
          border-radius: 999px;
          background: linear-gradient(175deg, #067F3A 0%, #05652E 100%);
          box-shadow: 0 0 12px rgba(56,178,106,0.25);
          transition: transform 0.25s ease;
        }
        .acct-toggle-thumb[data-mode="register"] { transform: translateX(100%); }
        .acct-toggle-btn {
          position: relative;
          z-index: 1;
          height: 40px;
          background: none;
          border: 0;
          cursor: pointer;
          font-family: 'Poppins_semibold', monospace;
          font-size: 0.75em;
          letter-spacing: 0.14em;
          color: #5C5A55;
          transition: color 0.2s ease;
        }
        .acct-toggle-btn[aria-selected="true"] { color: #fff; }
        .acct-container {
          position: relative;
          width: 100%;
          max-width: 380px;
          background: #FFFFFF url('/brand/paper-texture.webp');
          border: 1px solid rgba(6,127,58,0.2);
          border-radius: 10px;
          box-shadow: 0 14px 28px rgba(0,0,0,0.45), 0 10px 10px rgba(0,0,0,0.35);
          overflow: hidden;
        }
        .acct-form-box.is-hidden { display: none; }
        .acct-form {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 40px 32px;
          background: #FFFFFF url('/brand/paper-texture.webp');
          text-align: center;
        }
        .acct-title {
          font-family: 'Poppins_semibold', monospace;
          font-size: 1.6em;
          letter-spacing: 0.1em;
          color: #0B0A07;
          text-align: center;
          margin-bottom: 28px;
        }
        .acct-input {
          background: #fff;
          border: 1px solid rgba(11,10,7,0.2);
          color: #0B0A07;
          font-family: 'Poppins', monospace;
          font-size: 0.9em;
          padding: 10px 14px;
          border-radius: 2px;
          width: 100%;
          outline: none;
          margin-bottom: 14px;
        }
        .acct-input::placeholder { color: rgba(11,10,7,0.4); }
        .acct-field {
          width: 100%;
          margin-bottom: 14px;
          text-align: left;
        }
        .acct-field .acct-input { margin-bottom: 0; }
        .acct-pw-wrap { position: relative; width: 100%; }
        .acct-pw-wrap .acct-input { padding-right: 44px; }
        .acct-pw-toggle {
          position: absolute;
          top: 50%;
          right: 6px;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          padding: 0;
          background: none;
          border: 0;
          cursor: pointer;
          color: rgba(11,10,7,0.55);
        }
        .acct-pw-toggle:hover { color: #067F3A; }
        .acct-pw-toggle:focus-visible { outline: 2px solid #067F3A; outline-offset: 1px; }
        .acct-input.is-invalid { border-color: #A3322A; }
        .acct-input.is-invalid:focus {
          border-color: #A3322A;
          box-shadow: 0 0 0 1px #A3322A, 0 0 12px rgba(163,50,42,0.15);
        }
        .acct-field-error,
        .acct-field-hint {
          font-family: 'Arvo', monospace;
          font-size: 0.75em;
          margin-top: 6px;
        }
        .acct-field-error { color: #A3322A; }
        .acct-field-hint { color: rgba(11,10,7,0.55); }
        .acct-input:focus {
          border-color: #067F3A;
          box-shadow: 0 0 0 1px #067F3A, 0 0 12px rgba(6,127,58,0.15);
        }
        .acct-submit,
        .acct-ghost {
          font-family: 'Poppins_semibold', monospace;
          font-size: 0.85em;
          letter-spacing: 0.16em;
          height: 48px;
          padding: 0 45px;
          cursor: pointer;
          transition: transform 80ms ease-in;
        }
        .acct-submit { width: 100%; margin-top: 16px; }
        .acct-submit:active,
        .acct-ghost:active { transform: scale(0.95); }
        .acct-submit:focus-visible,
        .acct-ghost:focus-visible {
          outline: 2px solid #38B26A;
          outline-offset: 3px;
        }
        .acct-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .acct-submit.acct-submit-fit { width: auto; }
        .acct-btn-label {
          display: inline-block;
          transition: transform 0.15s ease;
        }
        .acct-toggle-btn:hover .acct-btn-label,
        .acct-submit:hover:not(:disabled) .acct-btn-label,
        .acct-ghost:hover .acct-btn-label { transform: scale(1.1); }
        .acct-error,
        .acct-notice {
          font-family: 'Arvo', monospace;
          font-size: 0.82em;
          margin-bottom: 14px;
          text-align: center;
        }
        .acct-error { color: #A3322A; }
        .acct-notice { color: #067F3A; }
                .acct-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          margin: 18px 0 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.78em;
          color: #5C5A55;
        }
        .acct-divider::before,
        .acct-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(11,10,7,0.15);
        }
        .acct-google {
          display: flex;
          justify-content: center;
          width: 100%;
          min-height: 44px;
        }
        .acct-overlay-container { display: none; }
                @media (max-width: 767px) {
          /* Top-align so the toggle sits a fixed 24px (wrap padding) below the header in both modes */
          .acct-inner { margin: 0 auto; }
        }
        @media (min-width: 768px) {
          .acct-toggle { display: none; }
          .acct-container {
            width: 768px;
            max-width: 100%;
            min-height: 600px;
          }
          .acct-form-box,
          .acct-form-box.is-hidden {
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            width: 50%;
            height: 100%;
            transition: all 0.6s ease-in-out;
          }
          .acct-form { padding: 0 50px; }
          .acct-signin { z-index: 2; }
          .acct-signup { opacity: 0; z-index: 1; }
          .acct-container.is-register .acct-signin { transform: translateX(100%); }
          .acct-container.is-register .acct-signup {
            transform: translateX(100%);
            opacity: 1;
            z-index: 5;
            animation: acct-show 0.6s;
          }
          .acct-overlay-container {
            display: block;
            position: absolute;
            top: 0;
            left: 50%;
            width: 50%;
            height: 100%;
            overflow: hidden;
            transition: transform 0.6s ease-in-out;
            z-index: 100;
          }
          .acct-container.is-register .acct-overlay-container { transform: translateX(-100%); }
          .acct-overlay {
            position: relative;
            left: -100%;
            width: 200%;
            height: 100%;
            background: linear-gradient(to right, #05652E, #067F3A);
            color: #FFFFFF;
            transform: translateX(0);
            transition: transform 0.6s ease-in-out;
          }
          .acct-container.is-register .acct-overlay { transform: translateX(50%); }
          .acct-overlay-panel {
            position: absolute;
            top: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 50%;
            height: 100%;
            padding: 0 40px;
            text-align: center;
            transform: translateX(0);
            transition: transform 0.6s ease-in-out;
          }
          .acct-overlay-left { transform: translateX(-20%); }
          .acct-container.is-register .acct-overlay-left { transform: translateX(0); }
          .acct-overlay-right { right: 0; transform: translateX(0); }
          .acct-container.is-register .acct-overlay-right { transform: translateX(20%); }
          .acct-overlay-title {
            font-family: 'Poppins_semibold', monospace;
            font-size: 1.6em;
            letter-spacing: 0.1em;
            color: #FFFFFF;
          }
          .acct-overlay-text {
            font-family: 'Poppins', monospace;
            font-size: 0.85em;
            line-height: 1.6;
            margin: 20px 0 30px;
            color: rgba(254,254,250,0.85);
          }
        }
        @keyframes acct-show {
          0%, 49.99% { opacity: 0; z-index: 1; }
          50%, 100% { opacity: 1; z-index: 5; }
        }
        @media (prefers-reduced-motion: reduce) {
          .acct-form-box,
          .acct-overlay-container,
          .acct-overlay,
          .acct-overlay-panel,
          .acct-toggle-thumb,
          .acct-btn-label { transition: none !important; animation: none !important; }
        }
      `}</style>

      <div className="acct-wrap">
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={startGoogleOneTap} />

        <div className="acct-inner">
          <div className="acct-toggle" role="tablist" aria-label="Sign in or join">
            <span className="acct-toggle-thumb" data-mode={mode} aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              aria-controls="acct-signin"
              className="acct-toggle-btn"
              onClick={() => setMode('signin')}
            >
              <span className="acct-btn-label">SIGN IN</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              aria-controls="acct-register"
              className="acct-toggle-btn"
              onClick={() => setMode('register')}
            >
              <span className="acct-btn-label">JOIN THE CLUB</span>
            </button>
          </div>

          <div className={`acct-container${mode === 'register' ? ' is-register' : ''}`}>
            <div
              id="acct-register"
              className={`acct-form-box acct-signup${mode === 'register' ? '' : ' is-hidden'}`}
              inert={mode !== 'register'}
            >
              <form className="acct-form" onSubmit={handleRegister} noValidate>
                <div className="acct-title">JOIN THE PLAYAZ CLUB</div>

                {registerError && <div className="acct-error" role="alert">{registerError}</div>}

                <div className="acct-field">
                  <input
                    type="text"
                    placeholder="Display name"
                    autoComplete="nickname"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    aria-label="Display name"
                    maxLength={50}
                    required
                    {...fieldProps('displayName')}
                  />
                  {renderFieldError('displayName')}
                </div>
                <div className="acct-field">
                  <input
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    aria-label="Email"
                    maxLength={254}
                    required
                    {...fieldProps('registerEmail')}
                  />
                  {renderFieldError('registerEmail')}
                </div>
                                <div className="acct-field">
                  <div className="acct-pw-wrap">
                    <input
                      type={showRegisterPassword ? 'text' : 'password'}
                      placeholder="Password"
                      autoComplete="new-password"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      aria-label="Password"
                      required
                      {...fieldProps('registerPassword')}
                    />
                    {renderPasswordToggle(showRegisterPassword, () => setShowRegisterPassword((v) => !v))}
                  </div>
                  {renderFieldError('registerPassword') ?? (
                    <div className="acct-field-hint">At least 8 characters.</div>
                  )}
                </div>
                <div className="acct-field">
                  <div className="acct-pw-wrap">
                    <input
                      type={showRegisterConfirm ? 'text' : 'password'}
                      placeholder="Confirm password"
                      autoComplete="new-password"
                      value={registerConfirmPassword}
                      onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                      aria-label="Confirm password"
                      required
                      {...fieldProps('registerConfirmPassword')}
                    />
                    {renderPasswordToggle(showRegisterConfirm, () => setShowRegisterConfirm((v) => !v), 'confirm password')}
                  </div>
                  {renderFieldError('registerConfirmPassword')}
                </div>
                <button type="submit" disabled={isRegistering} className="acct-submit glass-btn glass-btn--green">
                  <span className="acct-btn-label">{isRegistering ? 'JOINING…' : 'JOIN THE CLUB'}</span>
                </button>

                <p className="m-0 text-center text-[0.72rem] leading-relaxed text-[#0B0A07]/65">
                  By joining you agree to our <a href="/terms" className="underline">Terms</a> and <a href="/privacy" className="underline">Privacy Policy</a>.
                </p>

                <div className="acct-divider">or</div>
                <div ref={googleRegisterBtnRef} className="acct-google" />
              </form>
            </div>

            <div
              id="acct-signin"
              className={`acct-form-box acct-signin${mode === 'signin' ? '' : ' is-hidden'}`}
              inert={mode !== 'signin'}
            >
              <form className="acct-form" onSubmit={handleSignIn} noValidate>
                <div className="acct-title">SIGN IN</div>

                {signInNotice && <div className="acct-notice" role="status">{signInNotice}</div>}
                {signInError && <div className="acct-error" role="alert">{signInError}</div>}

                <div className="acct-field">
                  <input
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    aria-label="Email"
                    maxLength={254}
                    required
                    {...fieldProps('signInEmail')}
                  />
                  {renderFieldError('signInEmail')}
                </div>
                <div className="acct-field">
                  <div className="acct-pw-wrap">
                    <input
                      type={showSignInPassword ? 'text' : 'password'}
                      placeholder="Password"
                      autoComplete="current-password"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      aria-label="Password"
                      required
                      {...fieldProps('signInPassword')}
                    />
                    {renderPasswordToggle(showSignInPassword, () => setShowSignInPassword((v) => !v))}
                  </div>
                  {renderFieldError('signInPassword')}
                </div>
                <button type="submit" disabled={isSigningIn} className="acct-submit acct-submit-fit glass-btn glass-btn--green">
                  <span className="acct-btn-label">{isSigningIn ? 'SIGNING IN…' : 'SIGN IN'}</span>
                </button>

                <div className="acct-divider">or</div>
                <div ref={googleSignInBtnRef} className="acct-google" />
              </form>
            </div>

            <div className="acct-overlay-container">
              <div className="acct-overlay">
                <div className="acct-overlay-panel acct-overlay-left">
                  <div className="acct-overlay-title">WELCOME BACK</div>
                  <p className="acct-overlay-text">Sign in to see your orders and Club Points.</p>
                  <button type="button" className="acct-ghost glass-btn glass-btn--quiet" onClick={() => setMode('signin')}>
                    <span className="acct-btn-label">SIGN IN</span>
                  </button>
                </div>
                <div className="acct-overlay-panel acct-overlay-right">
                  <div className="acct-overlay-title">NEW HERE?</div>
                  <p className="acct-overlay-text">Join the Playaz Club to track orders and collect Club Points.</p>
                  <button type="button" className="acct-ghost glass-btn glass-btn--quiet" onClick={() => setMode('register')}>
                    <span className="acct-btn-label">JOIN THE CLUB</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}