// app/about/page.tsx — About Alexx A-Game
import type { Metadata } from 'next';
import Image from 'next/image';
import PageShell from '@/components/PageShell';
import PageTitle from '@/components/PageTitle';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import { ARTIST, MEDIA_BASE, OG_IMAGE, SITE_URL, SOCIAL } from '@/lib/site';

const PORTRAIT = (n: 1 | 2 | 3 | 4) => `${MEDIA_BASE}/portrait${n}.jpg`;

export const metadata: Metadata = {
  title: 'About',
  description: `${ARTIST} is a Jamaican musician, singer, songwriter, producer and performer. Born in St. Ann, cast as Peter Tosh in Bob Marley: One Love, and still moving forward.`,
  alternates: { canonical: '/about' },
  openGraph: {
    url: '/about',
    title: `About ${ARTIST}`,
    type: 'profile',
    images: [{ url: PORTRAIT(3), alt: `${ARTIST}, portrait` }, OG_IMAGE],
  },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: ARTIST,
  url: `${SITE_URL}/about`,
  image: [PORTRAIT(1), PORTRAIT(2), PORTRAIT(3), PORTRAIT(4)],
  jobTitle: 'Musician, singer, songwriter and producer',
  nationality: 'Jamaican',
  founder: { '@id': `${SITE_URL}/#label` },
  sameAs: [SOCIAL.spotify, SOCIAL.appleMusic, SOCIAL.youtube, SOCIAL.tiktok, SOCIAL.audiomack, SOCIAL.soundcloud],
};

/** A portrait in a frame that holds still while the photo zooms on hover. */
function Portrait({ n, alt, className = '', sizes, priority }: { n: 1 | 2 | 3 | 4; alt: string; className?: string; sizes: string; priority?: boolean }) {
  return (
    <figure className={`zoom-media frame hard relative m-0 overflow-hidden bg-ink-2 ${className}`}>
      <Image src={PORTRAIT(n)} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={person} />

      {/* Title */}
      <section className="paper-ink pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-site">
          <PageTitle tone="dark" ghost="About" kicker="Singer · Songwriter · Producer">
            {ARTIST}
          </PageTitle>
        </div>
      </section>

      {/* 1 — Introduction */}
      <section aria-label="Introduction" className="paper-ink pb-20 md:pb-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <Portrait n={1} alt={`${ARTIST} in a green beret and black suit, one hand raised to his face`} className="aspect-[4/5] lg:col-span-6" sizes="(min-width: 1024px) 50vw, 100vw" priority />
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6 text-[1.05rem] leading-relaxed text-paper/85">
            <p className="m-0 text-[1.35rem] md:text-[1.6rem] leading-snug text-paper">
              {ARTIST} is a Jamaican musician, singer, songwriter, producer and performer whose story is rooted in resilience,
              musicianship and an unwavering commitment to his craft.
            </p>
            <p className="m-0">
              A musician first and a storyteller at heart, he creates music rooted in perseverance, ambition, self-belief
              and overcoming adversity.
            </p>
          </div>
        </div>
      </section>

      {/* 2 — Beginnings */}
      <section aria-labelledby="about-start" className="on-light paper text-ink section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 flex flex-col gap-6 text-[1.05rem] leading-relaxed text-stone order-2 lg:order-1">
            <h2 id="about-start" className="display m-0 text-[2rem] md:text-[2.75rem] text-ink">
              The beginning
            </h2>
            <p className="m-0">
              Born and raised in St. Ann, Jamaica, A-Game&apos;s relationship with music began as a toddler, when he started
              playing instruments.
            </p>
            <p className="m-0">
              That passion led him to join Di Blueprint in his late teens, where he became a singer and bass player. In
              2012 the band won the Global Battle of the Bands, launching him into an international touring career and in
              front of audiences around the world.
            </p>
          </div>
          <Portrait n={2} alt={`${ARTIST} in dark sunglasses and a sleeveless black top, against a white background`} className="aspect-square lg:col-span-6 lg:col-start-7 order-1 lg:order-2" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      {/* 3 — Growth */}
      <section aria-labelledby="about-growth" className="paper-ink pt-20 pb-20 md:pt-28 md:pb-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <Portrait n={3} alt={`${ARTIST} in a tan suede jacket and sunglasses, standing in low light`} className="aspect-[2/3] max-h-[760px] lg:col-span-5" sizes="(min-width: 1024px) 42vw, 100vw" />
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-6 text-[1.05rem] leading-relaxed text-paper/85">
            <h2 id="about-growth" className="display m-0 text-[2rem] md:text-[2.75rem] text-paper">
              The rise
            </h2>
            <p className="m-0">
              After the band split, A-Game went solo, building a distinctive identity around motivational dancehall,
              reggae and contemporary Caribbean music. Working as an independent artiste, he earned recognition and
              features from BET, MTV, The Source, The FADER and BBC, along with extensive coverage from Jamaica&apos;s
              leading media outlets.
            </p>
            <p className="m-0">
              In 2022, following his first solo European tour, he was cast as reggae icon Peter Tosh in Bob Marley: One
              Love.
            </p>
          </div>
        </div>
      </section>

      {/* 4 — Now */}
      <section aria-labelledby="about-now" className="paper-ink relative isolate overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <Portrait n={4} alt={`${ARTIST} on stage, singing into a microphone with an electric guitar`} className="aspect-[4/5] lg:aspect-auto lg:min-h-[720px]" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="flex items-center px-4 py-16 md:px-12 lg:px-16">
            <div className="flex flex-col gap-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-paper/85">
              <h2 id="about-now" className="display m-0 text-[2rem] md:text-[2.75rem] text-paper">
                The comeback
              </h2>
              <p className="m-0">
                Then, while he was preparing to complete and release his debut album, the hard drives holding years of his
                music and creative material were stolen. The loss kept him from releasing music for about two years.
              </p>
              <p className="m-0">
                He did not let it define him. He regrouped, refocused and rebuilt: producing his own music, growing as a
                musician and songwriter, and creating an entirely new body of work.
              </p>
              <p className="m-0">
                Now {ARTIST} returns with a deeper sense of purpose and a renewed creative vision. It is not simply a
                comeback. It is a reintroduction to a more experienced, self-sufficient and musically evolved artiste.
              </p>
              <p className="m-0 text-paper">
                He doesn&apos;t simply sing about overcoming adversity. He has lived it. And after everything he has faced,
                he is still moving forward.
              </p>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <Button href="/music" variant="primary" size="lg">
                  <Icon name="play" className="w-3 h-3" />
                  Hear the music
                </Button>
                <Button href="/shows" variant="outline" size="lg">
                  Shows
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
