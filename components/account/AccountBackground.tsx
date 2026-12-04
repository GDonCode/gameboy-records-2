// components/account/AccountBackground.tsx
// A handheld-LCD field: deep green, a fine pixel grid, a slow scanline and a dark vignette.
export default function AccountBackground() {
  return (
    <div aria-hidden="true" className="account-bg pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0A3F20]">
      <style>{`
        .account-bg .glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 70% 55% at 85% 0%, rgba(40, 170, 90, 0.55), transparent 70%),
            radial-gradient(ellipse 60% 50% at 0% 100%, rgba(3, 28, 14, 0.9), transparent 70%);
        }
        .account-bg .pixels {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0, 0, 0, 0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.22) 1px, transparent 1px);
          background-size: 6px 6px;
        }
        .account-bg .scan {
          position: absolute; left: 0; right: 0; top: -30%; height: 30%;
          background: linear-gradient(to bottom, transparent, rgba(226, 186, 10, 0.1), transparent);
          animation: account-scan 9s linear infinite;
        }
        .account-bg .vignette {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.55));
        }
        @keyframes account-scan { to { transform: translateY(430%); } }
        @media (prefers-reduced-motion: reduce) { .account-bg .scan { animation: none; opacity: 0; } }
      `}</style>
      <span className="glow" />
      <span className="pixels" />
      <span className="scan" />
      <span className="vignette" />
    </div>
  );
}
