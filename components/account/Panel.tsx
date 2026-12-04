// components/account/Panel.tsx
// The Account design system: a green LCD field with hard-edged "cartridge" cards.
import type { ReactNode } from 'react';

const SEMI = { fontFamily: "'Poppins_semibold', sans-serif" } as const;
const BODY = { fontFamily: "'Poppins', sans-serif" } as const;

export type CardTone = 'paper' | 'ink' | 'yellow' | 'green';

const TONE: Record<CardTone, string> = {
  paper: 'bg-[#F3F1E6] text-[#0B0A07] shadow-[6px_6px_0_#0B0A07]',
  ink: 'bg-[#0B0A07] text-white shadow-[6px_6px_0_#E2BA0A]',
  yellow: 'bg-[#E2BA0A] text-[#0B0A07] shadow-[6px_6px_0_#0B0A07]',
  green: 'bg-[#067F3A] text-white shadow-[6px_6px_0_#0B0A07]',
};

/** A hard-edged card: 3px ink border and an offset shadow. */
export function Card({ children, className = '', tone = 'paper' }: { children: ReactNode; className?: string; tone?: CardTone }) {
  return <section className={`border-[3px] border-[#0B0A07] ${TONE[tone]} ${className}`}>{children}</section>;
}

/** The default white-ish card the form tabs sit in. */
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Card tone="paper" className={`p-5 md:p-8 ${className}`}>
      {children}
    </Card>
  );
}

/** Heading that sits directly on the green field. */
export function TabHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <header className="flex flex-col items-start gap-3">
      {eyebrow && (
        <span
          className="border-2 border-[#0B0A07] bg-[#E2BA0A] px-2.5 py-1 text-[0.7em] leading-none tracking-[0.22em] text-[#0B0A07] shadow-[3px_3px_0_#0B0A07]"
          style={SEMI}
        >
          {eyebrow}
        </span>
      )}
      <h1 className="m-0 text-[2em] md:text-[2.4em] leading-[1.05] uppercase tracking-[0.02em] text-white [text-shadow:3px_3px_0_#0B0A07]" style={SEMI}>
        {title}
      </h1>
      {subtitle && (
        <p className="m-0 max-w-[60ch] text-[0.95em] text-white/85" style={BODY}>
          {subtitle}
        </p>
      )}
    </header>
  );
}
