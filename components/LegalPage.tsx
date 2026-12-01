// components/LegalPage.tsx
// Shared frame for the legal pages: the page title on ink, then the text on paper in a readable column.
import type { ReactNode } from 'react';
import PageShell from '@/components/PageShell';
import PageTitle from '@/components/PageTitle';
import { LEGAL_UPDATED } from '@/lib/legal';

export default function LegalPage({ title, ghost, intro, children }: { title: string; ghost: string; intro: ReactNode; children: ReactNode }) {
  return (
    <PageShell>
      <section className="bg-ink px-4 pt-[calc(var(--header-h)+3rem)] pb-12 text-center">
        <PageTitle tone="dark" ghost={ghost} subtitle={`Last updated ${LEGAL_UPDATED}`}>
          {title}
        </PageTitle>
      </section>
      <section className="on-light paper text-ink">
        <div className="mx-auto w-full max-w-[760px] px-4 py-12 md:px-8 md:py-16">
          <p className="m-0 mb-10 text-[1.05rem] leading-relaxed text-stone">{intro}</p>
          <div className="flex flex-col gap-10">{children}</div>
        </div>
      </section>
    </PageShell>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 text-[0.97rem] leading-relaxed [&_a]:text-green-deep [&_a]:underline [&_a]:underline-offset-4 [&_ul]:m-0 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5 [&_p]:m-0">
      <h2 className="m-0 text-[1.25rem] font-bold uppercase tracking-[0.04em] text-green-deep">{title}</h2>
      {children}
    </section>
  );
}
