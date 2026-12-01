// app/shipping-returns/page.tsx — Shipping & Returns
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { LegalSection } from '@/components/LegalPage';
import { DEFECT_REPORT_DAYS, PRODUCTION_DAYS } from '@/lib/legal';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: `How ${SITE_NAME} merch is made, shipped and what to do if something is wrong with your order.`,
  alternates: { canonical: '/shipping-returns' },
};

export default function ShippingReturnsPage() {
  return (
    <LegalPage
      title="Shipping & Returns"
      ghost="Shipping"
      intro="Our merch is printed to order by a fulfilment partner and shipped straight to you. That keeps runs small and limited, and it shapes how shipping and returns work."
    >
      <LegalSection title="Making your order">
        <p>
          Nothing is printed until you order. Production usually takes {PRODUCTION_DAYS} working days, after which your order ships. Busy periods such as new drops can take longer.
        </p>
      </LegalSection>

      <LegalSection title="Shipping">
        <ul>
          <li>We ship to the countries offered at checkout. Shipping costs and estimated delivery times are shown before you pay.</li>
          <li>Delivery times are estimates. Customs, weather and carrier delays are outside our control.</li>
          <li>You&apos;ll see your order status and tracking link under <strong>My orders</strong> in your account once it ships. Orders from one purchase can arrive in separate parcels.</li>
          <li>Taxes, import duties and customs fees for your country may apply. They are your responsibility unless checkout says they are included.</li>
          <li>Please check your shipping address before you pay. We can&apos;t guarantee a change once production has started, and parcels returned because of a wrong or incomplete address may need to be re-shipped at your cost.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Returns and exchanges">
        <p>
          Because every piece is made specially for you, we can&apos;t accept returns or exchanges for change of mind, or for the wrong size ordered. Please check the size guide on the product page before you buy.
        </p>
      </LegalSection>

      <LegalSection title="Damaged, defective or wrong items">
        <p>
          If your order arrives damaged, has a printing or manufacturing fault, or isn&apos;t what you ordered, we&apos;ll make it right with a replacement or a refund, your choice. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or send a request from the Support tab in your account, within {DEFECT_REPORT_DAYS} days of delivery with:
        </p>
        <ul>
          <li>your order number;</li>
          <li>a clear photo of the problem and of the packaging if it was damaged.</li>
        </ul>
        <p>You don&apos;t need to send the item back unless we ask you to, in which case we&apos;ll cover the postage.</p>
      </LegalSection>

      <LegalSection title="Lost parcels">
        <p>
          If tracking shows your parcel delivered but you haven&apos;t received it, check with neighbours and your local carrier first, then contact us. If it is genuinely lost in transit we&apos;ll reship it or refund you.
        </p>
      </LegalSection>

      <LegalSection title="Cancelling an order">
        <p>
          Email us as soon as possible. We can cancel an order only until it goes into production. After that it can&apos;t be stopped.
        </p>
      </LegalSection>

      <LegalSection title="Refunds">
        <p>
          Approved refunds go back to your original payment method and usually appear within 5 to 10 working days, depending on your bank. Any Club Points earned on a refunded order are removed, and any welcome discount used on it is not reissued.
        </p>
      </LegalSection>

      <LegalSection title="Your legal rights">
        <p>
          Nothing in this policy affects rights you have under the consumer law where you live, including any right to a remedy for faulty goods. See also our <Link href="/terms">Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
