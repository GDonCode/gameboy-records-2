// app/privacy/page.tsx — Privacy Policy
import type { Metadata } from 'next';
import LegalPage, { LegalSection } from '@/components/LegalPage';
import { CLUB_NAME, CONTACT_EMAIL, POINTS_NAME, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE_NAME} collects, uses and protects your personal information.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      ghost="Privacy"
      intro={`${SITE_NAME} ("we", "us") runs this website. This policy explains what personal information we collect when you use it, why, who we share it with and the choices you have. We do not sell your personal information.`}
    >
      <LegalSection title="What we collect">
        <p>
          <strong>Account.</strong> When you join the {CLUB_NAME} we collect your name, email address and a password (stored only as a one-way hash). If you sign in with Google we receive your name, email address and profile picture from Google.
        </p>
        <p>
          <strong>Profile and addresses.</strong> If you add them, a profile photo, phone number and shipping addresses.
        </p>
        <p>
          <strong>Orders and {POINTS_NAME}.</strong> Items in your cart and wishlist, orders you place, and the points you earn and claim.
        </p>
        <p>
          <strong>Messages.</strong> Support requests you send, and your email address if you sign up for the newsletter or show alerts.
        </p>
        <p>
          <strong>Trivia and quests.</strong> Your scores and which quests you have completed. The public trivia leaderboard shows only a shortened name such as &quot;Alex G.&quot;.
        </p>
        <p>
          <strong>Security information.</strong> A log of sign-ins and account changes (such as password changes), including the device type your browser reports, so you can spot activity that isn&apos;t yours.
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul>
          <li>to run your account, sign you in and keep it secure;</li>
          <li>to take, pay for, fulfil and support orders;</li>
          <li>to award and track {POINTS_NAME} and rewards;</li>
          <li>to answer your messages;</li>
          <li>to send the newsletter and show alerts you asked for. You can unsubscribe at any time;</li>
          <li>to prevent abuse and fraud, and to meet legal obligations;</li>
          <li>to understand, in aggregate, how the site is used so we can improve it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Who we share it with">
        <p>We share information only with the services that help us run the site, and only what they need:</p>
        <ul>
          <li><strong>Supabase</strong> hosts our database and file storage (accounts, addresses, orders, points, profile photos).</li>
          <li><strong>Our online store</strong> (WooCommerce) and its <strong>payment providers</strong> process your order and payment. We never see or store your full card details.</li>
          <li><strong>Our print and fulfilment partner</strong> (Tapstitch) receives your name, shipping address, phone number and order items to make and ship your merch.</li>
          <li><strong>Google</strong> if you choose Sign in with Google.</li>
          <li><strong>Email delivery</strong>, which sends account codes, support replies and newsletters.</li>
          <li><strong>YouTube</strong> and streaming services, when you play or follow music links. They have their own privacy policies.</li>
        </ul>
        <p>We may also disclose information if the law requires it, or to protect our rights, our members or others.</p>
      </LegalSection>

      <LegalSection title="Cookies and similar technology">
        <p>
          We use a secure session cookie to keep you signed in. It is essential, so the site can&apos;t work without it. Your browser also stores small items on your device, for example to remember that you closed the sign-up invitation.
        </p>
        <p>
          If we turn on visitor analytics, we use a privacy-friendly tool that does not use cookies or track you across sites. Embedded players from YouTube or other services may set their own cookies once you play them.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep account information while your account is open. Order records are kept as long as needed for accounting, tax and dispute purposes. Newsletter addresses are kept until you unsubscribe. When we no longer need information we delete it or make it anonymous.
        </p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <p>
          You can view and edit your name, email, addresses and password in your account, and sign out of other devices from the Login &amp; security tab. You can ask us to access, correct, export or delete the personal information we hold about you, or to close your account, by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Depending on where you live, you may also have the right to object to or restrict some uses and to complain to your local data protection authority. We may need to keep some order records where the law requires it.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          Passwords are stored hashed, our database is not open to the public, and traffic to the site is encrypted. No system is perfectly secure, so please use a strong, unique password.
        </p>
      </LegalSection>

      <LegalSection title="International transfers">
        <p>
          Our service providers may process information in countries other than yours, including the United States. Where that happens we rely on the safeguards those providers offer.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          The site is not for children under 13, and we do not knowingly collect their information. If you believe a child has given us personal information, email us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update this policy and will change the date above when we do. If a change is significant we will tell members by email or on the site. Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
