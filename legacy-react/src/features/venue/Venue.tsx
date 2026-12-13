import { BrandShape, LarimarVeins } from '@/components/decor';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Venue.module.css';

interface VenueProps {
  readonly id: string;
  /** The hotel page, resolved by the app shell (it owns the routes). */
  readonly hotelHref: string;
}

/**
 * Where the conference happens: the hotel, a line about it, and two ways on —
 * the hotel page and directions. Directions are a link to the map, not an
 * embed, so the page still makes no third-party requests.
 */
export function Venue({ id, hotelHref }: VenueProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.venue} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={41} count={7} />
        <BrandShape
          name="leaf-frond-01"
          color="var(--c-aqua-300)"
          className={cx(styles.shape, styles.leaf)}
        />
        <BrandShape
          name="coral-staghorn"
          color="var(--c-coral-300)"
          className={cx(styles.shape, styles.coral)}
        />
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <h2 className={styles.title} id={`${id}-title`}>
            {t('venue.title')}
          </h2>
          <p className={styles.lead}>{t('venue.lead')}</p>
        </header>

        <article className={styles.card}>
          <h3 className={styles.name}>
            <a className={styles.nameLink} href={hotelHref}>
              {EVENT.venue.name}
            </a>
          </h3>
          <p className={styles.place}>
            {EVENT.venue.city}, {t(EVENT.venue.countryKey)}
            <span className={styles.dot} aria-hidden="true">
              ·
            </span>
            {t('hero.dates')}
          </p>
          <p className={styles.text}>{t('venue.body')}</p>

          <div className={styles.actions}>
            <a className={cx(styles.button, styles.primary)} href={hotelHref}>
              {t('venue.hotelLink')}
            </a>
            <a
              className={cx(styles.button, styles.secondary)}
              href={EVENT.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('venue.directions')}
              <span className="visually-hidden"> {t('venue.newTab')}</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
