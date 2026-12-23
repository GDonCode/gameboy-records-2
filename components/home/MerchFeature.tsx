// components/home/MerchFeature.tsx
// Home page merch section: the whole section is one face of a taped-up kraft paper parcel, seen straight on. Two long
// folds overlap across the middle, the triangular end flaps fold in over them, and tape holds it shut. The call to
// action is a till receipt laid on the centre, with a "coming soon" sticker until the shop opens. All of it is drawn in
// CSS (MerchBox.module.css).
import Icon from '@/components/icons';
import Button from '@/components/ui/Button';
import styles from '@/components/home/MerchBox.module.css';
import { SHOP_OPEN, SITE_NAME } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';

export default function MerchFeature() {
  const lines = SHOP_OPEN
    ? [['Merch drop', 'Open']]
    : [
        ['First drop', 'First in line'],
        ['Member discount', `${WELCOME_DISCOUNT_PERCENT}% off`],
      ];
  return (
    <section aria-labelledby="merch-title" className={`on-light text-ink ${styles.box}`}>
      {/* The wrapping: long folds, the tape along their overlap, then the end flaps, each taped at its tip */}
      <div className={styles.wrap} aria-hidden="true">
        <div className={`${styles.sheet} ${styles.sheetBottom}`} />
        <div className={`${styles.fold} ${styles.foldTop}`}>
          <div className={styles.sheet} />
        </div>
        <div className={`${styles.tape} ${styles.tapeSeam}`} />
        <div className={`${styles.end} ${styles.endLeft}`}>
          <div className={styles.sheet} />
        </div>
        <div className={`${styles.end} ${styles.endRight}`}>
          <div className={styles.sheet} />
        </div>
        <div className={`${styles.tape} ${styles.tapeLeft}`} />
        <div className={`${styles.tape} ${styles.tapeRight}`} />
      </div>

      <div className={styles.slip}>
        <div className={styles.receiptShadow}>
          <div className={styles.receipt}>
            <p className="m-0 text-[0.7rem] uppercase tracking-[0.24em]">{SITE_NAME}</p>
            <h2 id="merch-title" className="m-0 mt-2 display text-[3.75rem] sm:text-[4.75rem]">
              Merch
            </h2>
            <dl className={styles.lines}>
              {lines.map(([item, value]) => (
                <div key={item}>
                  <dt>{item}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="m-0 text-[0.85rem] leading-relaxed">
              {SHOP_OPEN ? 'The merch is here. Open it up.' : `Sign up and get ${WELCOME_DISCOUNT_PERCENT}% off the first drop.`}
            </p>
            <Button href={SHOP_OPEN ? '/shop' : '/account/login?mode=register'} variant="green" size="lg" className={`mt-6 w-full ${styles.cta}`}>
              {SHOP_OPEN ? 'Shop merch' : `Get ${WELCOME_DISCOUNT_PERCENT}% off`}
              <Icon name="arrow-right" className="w-5 h-5" />
            </Button>
            <div className={styles.barcode} aria-hidden="true" />
          </div>
        </div>
        {!SHOP_OPEN && (
          <p className={styles.sticker}>
            <span>Coming</span>
            <span>soon</span>
          </p>
        )}
      </div>

      {/* Printed handling marks */}
      <div className={styles.marks} aria-hidden="true">
        <span className={styles.arrows}>
          <svg viewBox="0 0 48 44" width="40" height="37" fill="currentColor">
            <path d="M12 0l10 12h-6v24H8V12H2zM36 0l10 12h-6v24h-8V12h-6zM2 40h44v4H2z" />
          </svg>
          This side up
        </span>
        <span className={styles.fragile}>Handle with bravery</span>
      </div>
    </section>
  );
}
