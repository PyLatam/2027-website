import hotelAerialResort from '@/assets/venue/hotel-aerial-resort.jpg';
import resortPoolBeach from '@/assets/venue/resort-pool-beach.jpg';
import resortSuite from '@/assets/venue/resort-suite.jpg';
import resortTerrace from '@/assets/venue/resort-terrace.jpg';
import spaceBallroom from '@/assets/venue/space-ballroom.jpg';
import spaceEventRoom from '@/assets/venue/space-event-room.jpg';
import spaceFoyer from '@/assets/venue/space-foyer.jpg';
import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Hotel.module.css';

interface Photo {
  readonly src: string;
  readonly altKey: MessageKey;
}

/** Where the conference itself happens: the rooms the hotel offers for events. */
const SPACE_PHOTOS: readonly Photo[] = [
  { src: spaceBallroom, altKey: 'hotel.photo.ballroom' },
  { src: spaceEventRoom, altKey: 'hotel.photo.eventRoom' },
  { src: spaceFoyer, altKey: 'hotel.photo.foyer' },
];

/** The resort around it: beach, terraces and rooms. */
const RESORT_PHOTOS: readonly Photo[] = [
  { src: resortPoolBeach, altKey: 'hotel.photo.poolBeach' },
  { src: resortTerrace, altKey: 'hotel.photo.terrace' },
  { src: resortSuite, altKey: 'hotel.photo.suite' },
];

const ESSENTIALS: readonly (readonly [title: MessageKey, text: MessageKey])[] = [
  ['hotel.essential.1.title', 'hotel.essential.1.text'],
  ['hotel.essential.2.title', 'hotel.essential.2.text'],
  ['hotel.essential.3.title', 'hotel.essential.3.text'],
  ['hotel.essential.4.title', 'hotel.essential.4.text'],
  ['hotel.essential.5.title', 'hotel.essential.5.text'],
  ['hotel.essential.6.title', 'hotel.essential.6.text'],
];

interface HotelProps {
  readonly id: string;
}

/**
 * The conference venue, in the order of the committee's "Venue" document:
 * what the place is, the experience, the essentials, how the stay works,
 * the resort, and how to get there. It is the whole of its own page, so the
 * hotel's name is that page's `<h1>`.
 */
export function Hotel({ id }: HotelProps) {
  const { t, locale } = useTranslation();
  const place = { venue: EVENT.venue.name, country: t(EVENT.venue.countryKey) };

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
          <p className={styles.eyebrow}>{t('hotel.eyebrow')}</p>
          <h1 className={styles.title} id={`${id}-title`}>
            {EVENT.venue.name}
          </h1>
          <p className={styles.tagline}>{t('hotel.tagline')}</p>
          <p className={styles.text}>{t('hotel.intro', place)}</p>
          <p className={styles.text}>{t('hotel.imagine')}</p>
        </header>

        <img
          className={styles.photo}
          src={hotelAerialResort}
          alt={t('hotel.photoAlt')}
          width={1024}
          height={683}
          decoding="async"
        />

        <section className={styles.block} aria-labelledby={`${id}-experience`}>
          <h2 className={styles.subtitle} id={`${id}-experience`}>
            {t('hotel.experience.title')}
          </h2>
          <div className={styles.prose}>
            <p className={styles.text}>{t('hotel.experience.1')}</p>
            <p className={styles.text}>{t('hotel.experience.2')}</p>
            <p className={styles.text}>{t('hotel.experience.3')}</p>
          </div>
          <PhotoRow photos={SPACE_PHOTOS} labelKey="hotel.photos.spaces" />
        </section>

        <section className={styles.block} aria-labelledby={`${id}-essentials`}>
          <h2 className={styles.subtitle} id={`${id}-essentials`}>
            {t('hotel.essentials.title')}
          </h2>
          <ul className={styles.list}>
            {ESSENTIALS.map(([title, text]) => (
              <li key={title} className={styles.item}>
                <span className={styles.itemTitle}>{t(title)}</span>
                <span className={styles.itemText}>{t(text)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.pass} aria-labelledby={`${id}-pass`}>
          <h2 className={styles.passTitle} id={`${id}-pass`}>
            {t('hotel.pass.title')}
          </h2>
          <p className={styles.passText}>{t('hotel.pass.1')}</p>
          <p className={styles.passText}>{t('hotel.pass.2')}</p>
          {/* TODO: the rates and registration URL is not published yet. When
              the committee supplies it, add it to `EVENT` and restore:
          <ButtonLink href={EVENT.venue.bookingUrl} external className={styles.passLink}>
            {t('hotel.pass.cta')}
          </ButtonLink>
          */}
        </section>

        <section className={styles.block} aria-labelledby={`${id}-discover`}>
          <h2 className={styles.subtitle} id={`${id}-discover`}>
            {t('hotel.discover.title', place)}
          </h2>
          <div className={styles.prose}>
            <p className={styles.text}>{t('hotel.discover.1')}</p>
            <p className={styles.text}>{t('hotel.discover.2')}</p>
          </div>
          <PhotoRow photos={RESORT_PHOTOS} labelKey="hotel.photos.resort" />
          <div className={styles.actions}>
            <ButtonLink href={EVENT.venue.websiteUrl[locale]} external>
              {t('hotel.discover.website')}
            </ButtonLink>
            <ButtonLink href={EVENT.venue.galleryUrl[locale]} variant="outline" external>
              {t('hotel.discover.gallery')}
            </ButtonLink>
          </div>
        </section>

        <section className={styles.location} aria-labelledby={`${id}-location`}>
          <div className={styles.locationDecor} aria-hidden="true">
            <LarimarVeins className={styles.locationVeins} seed={71} count={5} />
            <BrandShape
              name="leaf-frond-02"
              color="var(--c-aqua-500)"
              className={styles.locationLeaf}
            />
          </div>

          <div className={styles.locationGrid}>
            <div className={styles.locationMain}>
              <h2 className={styles.locationTitle} id={`${id}-location`}>
                {t('hotel.location.title')}
              </h2>
              <p className={styles.locationText}>{t('hotel.location.body', place)}</p>

              <div className={styles.addressCard}>
                <h3 className={styles.locationLabel}>{t('hotel.location.address')}</h3>
                <address className={styles.address}>
                  <strong className={styles.addressName}>{EVENT.venue.name}</strong>
                  {EVENT.venue.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <span>{place.country}</span>
                </address>
              </div>

              <p className={styles.locationText}>{t('hotel.location.transport')}</p>
              <ButtonLink href={EVENT.venue.mapsUrl} external className={styles.mapLink}>
                {t('hotel.location.map')}
              </ButtonLink>
            </div>

            <div className={styles.route}>
              <h3 className={styles.locationLabel}>{t('hotel.location.airports')}</h3>
              <ol className={styles.airports}>
                {EVENT.venue.airports.map((airport) => (
                  <li key={airport.code} className={styles.airport}>
                    <span className={styles.airportHead}>
                      <span className={styles.airportCode}>{airport.code}</span>
                      {airport.recommended && (
                        <span className={styles.airportBadge}>
                          {t('hotel.location.recommended')}
                        </span>
                      )}
                    </span>
                    <span className={styles.airportName}>{t(airport.nameKey)}</span>
                    {/* The big figure is for the eye; screen readers get the
                        time in words instead. */}
                    <span className={styles.airportTime} aria-hidden="true">
                      <span className={styles.airportApprox}>
                        {t('hotel.location.approx')}
                      </span>
                      {t(airport.shortTimeKey)}
                    </span>
                    <span className="visually-hidden">{t(airport.timeKey)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <footer className={styles.closing}>
          <h2 className={styles.closingTitle}>{t('hotel.closing.title')}</h2>
          <p className={styles.text}>{t('hotel.closing.body')}</p>
          <p className={styles.signoff}>{t('hotel.closing.signoff')}</p>
        </footer>
      </div>
    </section>
  );
}

interface PhotoRowProps {
  readonly photos: readonly Photo[];
  /** Names the row for screen readers, since it scrolls on its own. */
  readonly labelKey: MessageKey;
}

/**
 * Three photos side by side on wide screens. On phones the row scrolls
 * sideways and snaps to each photo, with the next one peeking in: plain CSS,
 * no arrows or dots. It is focusable so the keyboard can scroll it too.
 */
function PhotoRow({ photos, labelKey }: PhotoRowProps) {
  const { t } = useTranslation();

  return (
    <ul className={styles.photoRow} aria-label={t(labelKey)} tabIndex={0}>
      {photos.map(({ src, altKey }) => (
        <li key={src}>
          <img
            className={styles.rowPhoto}
            src={src}
            alt={t(altKey)}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}
