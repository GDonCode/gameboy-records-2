// app/terms/page.tsx — Terms of Use
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { LegalSection } from '@/components/LegalPage';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';
import { CLUB_NAME, CONTACT_EMAIL, POINTS_NAME, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `The terms for using the ${SITE_NAME} website, the ${CLUB_NAME} and our shop.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      ghost="Terms"
      intro={`These terms apply when you use the ${SITE_NAME} website, join the ${CLUB_NAME} or buy from our shop. By using the site you agree to them. If you don't agree, please don't use it.`}
    >
      <LegalSection title="Your account">
        <p>
          You must be at least 13 to create an account. Give accurate information, keep your password to yourself and tell us straight away if you think someone else has used your account. You are responsible for what happens under it. We may suspend or close accounts that break these terms or are used to abuse the site.
        </p>
      </LegalSection>

      <LegalSection title={`${CLUB_NAME} and ${POINTS_NAME}`}>
        <p>
          Membership is free. {POINTS_NAME} and rewards are a thank-you for taking part. They have no cash value, can&apos;t be sold or transferred, and are lost if your account is closed for breaking these terms. We can change how points are earned, which rewards are offered and what they cost. We will not take away points you have already earned without good reason, such as fraud or abuse of the system.
        </p>
      </LegalSection>

      <LegalSection title="Welcome offer">
        <p>
          Members who join before the first merch drop get {WELCOME_DISCOUNT_PERCENT}% off their first order in that drop. It is applied automatically at checkout, is limited to one use per customer and can&apos;t be combined with other discounts unless we say so. It has no cash value and ends when the first drop ends. We may withdraw it from accounts we reasonably believe are duplicates or abusing the offer.
        </p>
      </LegalSection>

      <LegalSection title="Buying from the shop">
        <p>
          Prices are shown in US dollars unless stated otherwise. Shipping, taxes and duties are shown at checkout where they apply. An order is accepted when your payment succeeds and we confirm it. We may refuse or cancel an order, for example because of a pricing error, an item that is no longer available or suspected fraud, and will refund anything you paid. Merch is made to order: see our <Link href="/shipping-returns">Shipping &amp; Returns</Link> policy for delivery, defects and refunds.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>break the law or infringe anyone&apos;s rights;</li>
          <li>attempt to get into other people&apos;s accounts or our systems, or probe or overload them;</li>
          <li>use bots, scrapers or scripts to collect data, farm {POINTS_NAME} or cheat at trivia and quests;</li>
          <li>send us spam, abuse or anything harmful or misleading;</li>
          <li>copy, resell or republish the site&apos;s content without permission.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Our content">
        <p>
          The music, videos, artwork, designs, logos, text and software on this site belong to {SITE_NAME}, Alexx A-Game or our licensors and are protected by copyright and trademark law. You may view and share them for personal, non-commercial use, for example by linking to a page. Anything beyond that needs our written permission.
        </p>
      </LegalSection>

      <LegalSection title="What you send us">
        <p>
          When you send us a message or other material you keep your rights in it, and you give us permission to use it to respond to you and run the site. Don&apos;t send anything you don&apos;t have the right to share.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links and services">
        <p>
          The site links to services we don&apos;t control, such as streaming platforms, social networks and payment pages. They have their own terms and privacy policies and we aren&apos;t responsible for them.
        </p>
      </LegalSection>

      <LegalSection title="Availability and disclaimers">
        <p>
          We work to keep the site running but provide it &quot;as is&quot; and can&apos;t promise it will always be available or error-free. We may change or remove features, including the shop, rewards and games, at any time. Nothing in these terms limits rights you have under the law that can&apos;t be excluded.
        </p>
      </LegalSection>

      <LegalSection title="Limit of liability">
        <p>
          To the extent the law allows, we aren&apos;t liable for indirect or consequential losses, or for loss of profit, data or goodwill, arising from your use of the site. Our total liability for any claim relating to an order is limited to the amount you paid for that order. This doesn&apos;t limit liability that can&apos;t be limited by law, such as for death or personal injury caused by negligence, or for fraud.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms and will change the date above when we do. Using the site after a change means you accept it. Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
