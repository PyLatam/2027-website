import hotelGardens from '@/assets/venue/hotel-gardens.jpg';
import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Hotel.module.css';

const HIGHLIGHTS: readonly MessageKey[] = [
  'hotel.highlight.1',
  'hotel.highlight.2',
  'hotel.highlight.3',
];

interface HotelProps {
  readonly id: string;
}

/**
 * The conference hotel, as the 2019 site's hotel page had it: what the place
 * is, the essentials at a glance, and how to get there. It is the whole of its
 * own page, so its title is that page's `<h1>`.
 */
export function Hotel({ id }: HotelProps) {
  const { t } = useTranslation();
  const place = {
    venue: EVENT.venue.name,
    city: EVENT.venue.city,
    country: t(EVENT.venue.countryKey),
  };

  return (
    <section className={styles.hotel} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={53} count={7} />
        <BrandShape
          name="leaf-frond-trio"
          color="var(--c-aqua-300)"
          className={cx(styles.shape, styles.leafRight)}
        />
        <BrandShape
          name="leaf-frond-01"
          color="var(--c-coral-300)"
          className={cx(styles.shape, styles.leafLeft)}
        />
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <h1 className={styles.title} id={`${id}-title`}>
            {t('hotel.title')}
          </h1>
          <p className={styles.name}>{EVENT.venue.name}</p>
          <p className={styles.intro}>{t('hotel.intro', place)}</p>
          <p className={styles.intro}>{t('hotel.body')}</p>
        </header>

        <img
          className={styles.photo}
          src={hotelGardens}
          alt={t('hotel.photoAlt')}
          width={1024}
          height={683}
          decoding="async"
        />

        <div className={styles.highlights}>
          <h2 className={styles.subtitle}>{t('hotel.highlights.title')}</h2>
          <ul className={styles.list}>
            {HIGHLIGHTS.map((key) => (
              <li key={key} className={styles.item}>
                {t(key)}
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.directions} aria-labelledby={`${id}-directions`}>
          <h2 className={styles.directionsTitle} id={`${id}-directions`}>
            {t('hotel.directions.title')}
          </h2>
          <p className={styles.directionsText}>
            {EVENT.venue.name}
            <br />
            {EVENT.venue.city}, {place.country}
          </p>
          <p className={styles.directionsText}>{t('hotel.directions.body')}</p>
          <ButtonLink href={EVENT.venue.mapsUrl} external className={styles.mapLink}>
            {t('hotel.directions.link')}
          </ButtonLink>
        </aside>
      </div>
    </section>
  );
}
