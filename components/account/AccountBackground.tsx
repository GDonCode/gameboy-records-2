// components/account/AccountBackground.tsx
// Slow, soft-focus colour fields drifting over black, with film grain on top. Brand green and brand yellow only.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function AccountBackground() {
  return (
    <div aria-hidden="true" className="account-bg pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0B0A07]">
      <style>{`
        .account-bg .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          will-change: transform;
          animation: account-drift var(--dur) ease-in-out infinite alternate;
        }
        .account-bg .blob--a { --dur: 34s; width: 80vw; height: 26vw; left: -18vw; top: 6%;  background: radial-gradient(closest-side, #067F3A, rgba(6,127,58,0)); transform: rotate(-16deg); --dx: 8vw;  --dy: 4vh;  --r: -10deg; opacity: .9; }
        .account-bg .blob--b { --dur: 42s; width: 70vw; height: 20vw; left: 8vw;   top: 34%; background: radial-gradient(closest-side, #E2BA0A, rgba(226,186,10,0)); transform: rotate(-12deg); --dx: -6vw; --dy: 5vh;  --r: -6deg;  opacity: .75; }
        .account-bg .blob--c { --dur: 38s; width: 75vw; height: 24vw; left: 28vw;  top: 58%; background: radial-gradient(closest-side, #067F3A, rgba(6,127,58,0)); transform: rotate(-14deg); --dx: -8vw; --dy: -4vh; --r: -8deg;  opacity: .85; }
        .account-bg .blob--d { --dur: 46s; width: 55vw; height: 18vw; left: 52vw;  top: -4%; background: radial-gradient(closest-side, #E2BA0A, rgba(226,186,10,0)); transform: rotate(-20deg); --dx: 5vw;  --dy: 6vh;  --r: 6deg;   opacity: .6; }
        .account-bg .blob--e { --dur: 40s; width: 60vw; height: 18vw; left: -14vw; top: 70%; background: radial-gradient(closest-side, #E2BA0A, rgba(226,186,10,0)); transform: rotate(-10deg); --dx: 7vw;  --dy: -3vh; --r: -4deg;  opacity: .5; }
        @keyframes account-drift {
          to { transform: translate3d(var(--dx), var(--dy), 0) rotate(var(--r)); }
        }
        @media (prefers-reduced-motion: reduce) { .account-bg .blob { animation: none; } }
        .account-bg .grain { position: absolute; inset: 0; background-image: ${GRAIN}; background-size: 240px 240px; opacity: .22; mix-blend-mode: overlay; }
      `}</style>
      <span className="blob blob--a" />
      <span className="blob blob--b" />
      <span className="blob blob--c" />
      <span className="blob blob--d" />
      <span className="blob blob--e" />
      <span className="grain" />
    </div>
  );
}
