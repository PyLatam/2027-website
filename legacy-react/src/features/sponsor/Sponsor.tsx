import spaceEventRoom from '@/assets/venue/space-event-room.jpg';
import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Sponsor.module.css';

const REASONS: readonly (readonly [title: MessageKey, text: MessageKey])[] = [
  ['sponsor.why.1.title', 'sponsor.why.1.text'],
  ['sponsor.why.2.title', 'sponsor.why.2.text'],
  ['sponsor.why.3.title', 'sponsor.why.3.text'],
  ['sponsor.why.4.title', 'sponsor.why.4.text'],
  ['sponsor.why.5.title', 'sponsor.why.5.text'],
  ['sponsor.why.6.title', 'sponsor.why.6.text'],
];

const PRODUCTION: readonly MessageKey[] = [
  'sponsor.fund.production.1',
  'sponsor.fund.production.2',
  'sponsor.fund.production.3',
  'sponsor.fund.production.4',
];

interface SponsorProps {
  readonly id: string;
}

/**
 * The committee's "Become a Sponsor" document, in its order: why sponsor,
 * the all-inclusive format, what sponsorship pays for, and how to get in
 * touch. It is the whole of its own page, so its title is that page's `<h1>`.
 */
export function Sponsor({ id }: SponsorProps) {
  const { t } = useTranslation();
  const place = { venue: EVENT.venue.name, country: t(EVENT.venue.countryKey) };

  return (
    <section className={styles.sponsor} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={67} count={7} />
        <BrandShape
          name="leaf-frond-trio"
          color="var(--c-aqua-300)"
          className={cx(styles.shape, styles.leafRight)}
        />
        <BrandShape
          name="coral-fan"
          color="var(--c-coral-300)"
          className={cx(styles.shape, styles.coralLeft)}
        />
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <h1 className={styles.title} id={`${id}-title`}>
            {t('sponsor.title')}
          </h1>
          <p className={styles.tagline}>{t('sponsor.tagline')}</p>
          <p className={styles.text}>{t('sponsor.intro.1')}</p>
          <p className={styles.text}>{t('sponsor.intro.2', place)}</p>
          <p className={styles.text}>{t('sponsor.intro.3')}</p>
        </header>

        <section aria-labelledby={`${id}-why`}>
          <h2 className={styles.subtitle} id={`${id}-why`}>
            {t('sponsor.why.title')}
          </h2>
          <ul className={styles.cards}>
            {REASONS.map(([title, text]) => (
              <li key={title} className={styles.card}>
                <span className={styles.cardTitle}>{t(title)}</span>
                <span className={styles.cardText}>{t(text)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.split} aria-labelledby={`${id}-unique`}>
          <div className={styles.prose}>
            <h2 className={styles.subtitle} id={`${id}-unique`}>
              {t('sponsor.unique.title')}
            </h2>
            <p className={styles.text}>{t('sponsor.unique.1')}</p>
            <p className={styles.text}>{t('sponsor.unique.2')}</p>
            <p className={styles.text}>{t('sponsor.unique.3')}</p>
          </div>
          <img
            className={styles.photo}
            src={spaceEventRoom}
            alt={t('sponsor.unique.photoAlt')}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
          />
        </section>

        <section aria-labelledby={`${id}-impact`}>
          <div className={styles.prose}>
            <h2 className={styles.subtitle} id={`${id}-impact`}>
              {t('sponsor.impact.title')}
            </h2>
            <p className={styles.text}>{t('sponsor.impact.1')}</p>
            <p className={styles.text}>{t('sponsor.impact.2')}</p>
            <p className={cx(styles.text, styles.strong)}>
              {t('sponsor.impact.supports')}
            </p>
          </div>

          <div className={styles.funds}>
            <article className={styles.fund}>
              <h3 className={styles.fundTitle}>{t('sponsor.fund.production.title')}</h3>
              <ul className={styles.fundList}>
                {PRODUCTION.map((key) => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ul>
            </article>
            <article className={styles.fund}>
              <h3 className={styles.fundTitle}>{t('sponsor.fund.aid.title')}</h3>
              <p className={styles.fundText}>{t('sponsor.fund.aid.text')}</p>
            </article>
            <article className={styles.fund}>
              <h3 className={styles.fundTitle}>{t('sponsor.fund.community.title')}</h3>
              <p className={styles.fundText}>
                {t('sponsor.fund.community.lead')}
                <a
                  className={styles.link}
                  href={EVENT.kidsWorkshopPartnerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('about.kids.link')}
                  <span className="visually-hidden"> {t('link.newTab')}</span>
                </a>
                {t('sponsor.fund.community.rest')}
              </p>
            </article>
          </div>

          <p className={cx(styles.text, styles.prose)}>{t('sponsor.impact.together')}</p>
        </section>

        <section className={styles.contact} aria-labelledby={`${id}-contact`}>
          <h2 className={styles.contactTitle} id={`${id}-contact`}>
            {t('sponsor.contact.title')}
          </h2>
          <p className={styles.contactText}>{t('sponsor.contact.1')}</p>
          <p className={styles.contactText}>{t('sponsor.contact.2')}</p>
          <ButtonLink href={`mailto:${EVENT.contact.email}`} className={styles.mailLink}>
            {EVENT.contact.email}
          </ButtonLink>
          <p className={styles.future}>{t('sponsor.contact.future')}</p>
          <p className={styles.motto}>{t('sponsor.contact.motto')}</p>
        </section>
      </div>
    </section>
  );
}
