import hotelAerialSunset from '@/assets/venue/hotel-aerial-sunset.jpg';
import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Venue.module.css';

interface VenueProps {
  readonly id: string;
  /** The hotel page, resolved by the app shell (it owns the routes). */
  readonly hotelHref: string;
  /** `dark` under a night hero, so the page stays at night; see `scenes.ts`. */
  readonly tone?: 'light' | 'dark' | undefined;
}

/**
 * Where the conference happens: a photo of the hotel beside a card with its
 * name, a line about it, and two ways on — the hotel page and directions.
 * Directions are a link to the map, not an embed, so the page still makes no
 * third-party requests.
 */
export function Venue({ id, hotelHref, tone = 'light' }: VenueProps) {
  const { t } = useTranslation();

  return (
    <section
      className={styles.venue}
      id={id}
      data-tone={tone}
      aria-labelledby={`${id}-title`}
    >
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
        <h2 className={styles.title} id={`${id}-title`}>
          {t('venue.title')}
        </h2>

        {/* The photo leads to the hotel page too, as visitors expect. It is a
            duplicate of the links in the card, so it stays out of the tab
            order and the accessibility tree. */}
        <a className={styles.figure} href={hotelHref} tabIndex={-1} aria-hidden="true">
          <img
            className={styles.photo}
            src={hotelAerialSunset}
            alt=""
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
          />
        </a>

        <article className={styles.card}>
          <h3 className={styles.name}>
            <a className={styles.nameLink} href={hotelHref}>
              {EVENT.venue.name}
            </a>
          </h3>
          <p className={styles.tagline}>{t('venue.tagline')}</p>
          <p className={styles.text}>{t('venue.body')}</p>

          <div className={styles.actions}>
            <ButtonLink href={hotelHref}>{t('venue.hotelLink')}</ButtonLink>
            <ButtonLink href={EVENT.venue.mapsUrl} variant="outline" external>
              {t('venue.directions')}
            </ButtonLink>
          </div>
        </article>
      </div>
    </section>
  );
}
