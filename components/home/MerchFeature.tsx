// components/home/MerchFeature.tsx
// Home page merch section: the whole section is the top of a taped-shut cardboard box, seen from straight above.
// Two flaps meet across the middle under a strip of tape; the call to action is the shipping label on the lower flap,
// with a "coming soon" sticker on the upper one until the shop opens. All of it is drawn in CSS (MerchBox.module.css).
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import styles from '@/components/home/MerchBox.module.css';
import { SHOP_OPEN, SITE_NAME } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

const TAPE_TEXT = Array.from({ length: 12 }, () => SITE_NAME).join(' ★ ');

export default function MerchFeature() {
  return (
    <section aria-labelledby="merch-title" className={`on-light text-ink ${styles.box}`}>
      <div className={`${styles.flap} ${styles.flapTop}`}>
        <h2 id="merch-title" className={styles.printed}>
          Merch
        </h2>
        {!SHOP_OPEN && (
          <p className={styles.sticker}>
            <span>Coming</span>
            <span>soon</span>
          </p>
        )}
      </div>

      {/* The tape over the seam where the box would open */}
      <div className={styles.tape} aria-hidden="true">
        <span>{TAPE_TEXT}</span>
      </div>

      <div className={`${styles.flap} ${styles.flapBottom}`}>
        <div className={styles.label}>
          <p className="m-0 eyebrow text-stone">{SHOP_OPEN ? 'Now shipping' : 'First drop'}</p>
          <p className="m-0 mt-3 display text-[1.5rem] sm:text-[2.1rem] text-balance">
            {SHOP_OPEN ? 'The box is open' : 'Sealed until drop day'}
          </p>
          <p className="m-0 mt-3 mx-auto max-w-[40ch] text-[0.95rem] leading-relaxed">
            {SHOP_OPEN ? 'The merch is here. Open it up.' : `Sign up and get ${WELCOME_DISCOUNT_PERCENT}% off the first drop.`}
          </p>
          <Button href={SHOP_OPEN ? '/shop' : '/account/login?mode=register'} variant="green" size="lg" className="mt-6">
            {SHOP_OPEN ? 'Shop merch' : `Get ${WELCOME_DISCOUNT_PERCENT}% off`}
            <Icon name="arrow-right" className="w-3.5 h-3.5" />
          </Button>
          <div className={styles.barcode} aria-hidden="true" />
        </div>

        {/* Printed handling marks */}
        <div className={styles.marks} aria-hidden="true">
          <span className={styles.arrows}>
            <svg viewBox="0 0 48 44" width="48" height="44" fill="currentColor">
              <path d="M12 0l10 12h-6v24H8V12H2zM36 0l10 12h-6v24h-8V12h-6zM2 40h44v4H2z" />
            </svg>
            This side up
          </span>
          <span className={styles.fragile}>Handle with care</span>
        </div>
      </div>
    </section>
  );
}
