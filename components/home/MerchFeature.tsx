// components/home/MerchFeature.tsx
// Home page merch section: one taped-shut cardboard box. The call to action is the shipping label stuck on its front,
// with a "coming soon" sticker over the corner until the shop opens. All of it is drawn in CSS (MerchBox.module.css).
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import styles from '@/components/home/MerchBox.module.css';
import { SHOP_OPEN, SITE_NAME } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

// The label's name reads once down the tape: first word on the lid, the rest on the fold.
const [TAPE_TOP, ...TAPE_REST] = SITE_NAME.split(' ');

export default function MerchFeature() {
  return (
    <section aria-labelledby="merch-title" className="on-light paper-deep text-ink section-y overflow-hidden">
      <div className="container-site">
        <div className={styles.box}>
          {/* Lid: the two flaps meet down the middle, taped over */}
          <div className={styles.lid} aria-hidden="true">
            <div className={`${styles.lidFace} ${styles.cardboard}`} />
            <div className={`${styles.tape} ${styles.tapeLid}`}>
              <span>{TAPE_TOP}</span>
            </div>
          </div>

          <div className={`${styles.front} ${styles.cardboard}`}>
            {/* The same strip of tape, folded down over the front edge */}
            <div className={`${styles.tape} ${styles.tapeFront}`} aria-hidden="true">
              <span>{TAPE_REST.join(' ')}</span>
            </div>

            <h2 id="merch-title" className={styles.printed}>
              Merch
            </h2>

            <div className={styles.label}>
              <p className="m-0 eyebrow text-stone">{SHOP_OPEN ? 'Now shipping' : 'First drop'}</p>
              <p className="m-0 mt-3 display text-[1.5rem] sm:text-[2.1rem] text-balance">
                {SHOP_OPEN ? 'The box is open' : 'Sealed until drop day'}
              </p>
              <p className="m-0 mt-3 mx-auto max-w-[40ch] text-[0.95rem] leading-relaxed">
                {SHOP_OPEN
                  ? 'The merch is here. Open it up.'
                  : `Sign up and get ${WELCOME_DISCOUNT_PERCENT}% off the first drop.`}
              </p>
              <Button
                href={SHOP_OPEN ? '/shop' : '/account/login?mode=register'}
                variant="green"
                size="lg"
                className="mt-6"
              >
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

            {!SHOP_OPEN && (
              <p className={styles.sticker}>
                <span>Coming</span>
                <span>soon</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
