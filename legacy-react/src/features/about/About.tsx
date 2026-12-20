import type { ReactNode } from 'react';

import { BrandShape, LarimarVeins } from '@/components/decor';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './About.module.css';

const TRACKS: readonly (readonly [title: MessageKey, text: MessageKey])[] = [
  ['about.track.es.title', 'about.track.es.text'],
  ['about.track.en.title', 'about.track.en.text'],
  ['about.track.ai.title', 'about.track.ai.text'],
];

interface DateRow {
  readonly label: MessageKey;
  readonly when: MessageKey;
  readonly note?: MessageKey;
}

const DATES: readonly DateRow[] = [
  { label: 'about.date.1.label', when: 'about.date.1.when' },
  { label: 'about.date.2.label', when: 'about.date.2.when' },
  { label: 'about.date.3.label', when: 'about.date.3.when', note: 'about.date.3.note' },
];

interface AboutProps {
  readonly id: string;
  /** Pages the copy links to, resolved by the app shell (it owns the routes). */
  readonly hotelHref: string;
  readonly conductHref: string;
  readonly sponsorHref: string;
}

/**
 * What PyCon Latam is, on the deep-ocean band: the committee's "About"
 * document, section by section. On wide screens each section's heading sits
 * in a column beside its text.
 */
export function About({ id, hotelHref, conductHref, sponsorHref }: AboutProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.about} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={29} />
        <BrandShape
          name="leaf-frond-02"
          color="var(--c-aqua-500)"
          className={cx(styles.shape, styles.leaf)}
        />
        <BrandShape
          name="coral-staghorn"
          color="var(--c-ocean-500)"
          className={cx(styles.shape, styles.coral)}
        />
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <h2 className={styles.title} id={`${id}-title`}>
            {t('about.title')}
          </h2>
          <p className={styles.lead}>{t('about.lead')}</p>
        </header>

        <Block id={`${id}-what`} title={t('about.what.title')}>
          <p className={styles.text}>
            {t('about.what.intro.lead')}
            <a className={styles.link} href={hotelHref}>
              {EVENT.venue.name}
            </a>
            {t('about.what.intro.rest')}
          </p>
          <p className={styles.text}>{t('about.what.1')}</p>
          <p className={styles.text}>{t('about.what.2')}</p>
          <p className={styles.text}>{t('about.what.3')}</p>
        </Block>

        <Block id={`${id}-happens`} title={t('about.happens.title')}>
          <p className={styles.text}>{t('about.happens.1')}</p>
          <p className={styles.text}>{t('about.happens.2')}</p>
          <p className={styles.text}>{t('about.tracks.intro')}</p>
          <ul className={styles.cards}>
            {TRACKS.map(([title, text]) => (
              <li key={title} className={styles.card}>
                <span className={styles.cardTitle}>{t(title)}</span>
                <span className={styles.cardText}>{t(text)}</span>
              </li>
            ))}
          </ul>
          <p className={styles.text}>{t('about.happens.3')}</p>
          <p className={styles.text}>
            {t('about.kids.lead')}
            <a
              className={styles.link}
              href={EVENT.kidsWorkshopPartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('about.kids.link')}
              <span className="visually-hidden"> {t('link.newTab')}</span>
            </a>
            {t('about.kids.rest')}
          </p>
          <p className={styles.text}>{t('about.happens.4')}</p>
        </Block>

        <Block id={`${id}-dates`} title={t('about.dates.title')}>
          <dl className={styles.dates}>
            {DATES.map(({ label, when, note }) => (
              <div key={label} className={styles.date}>
                <dt className={styles.dateLabel}>{t(label)}</dt>
                <dd className={styles.dateWhen}>{t(when)}</dd>
                {note && <dd className={styles.dateNote}>{t(note)}</dd>}
              </div>
            ))}
          </dl>
        </Block>

        <Block id={`${id}-who`} title={t('about.who.title')}>
          <p className={styles.text}>{t('about.who.1')}</p>
          <p className={styles.text}>{t('about.who.2')}</p>
          <p className={styles.text}>{t('about.who.3')}</p>
          <p className={styles.text}>{t('about.who.4')}</p>
          <p className={styles.text}>
            {t('about.who.conduct.lead')}
            <a className={styles.link} href={conductHref}>
              {t('about.who.conduct.link')}
            </a>
            {t('about.who.conduct.rest')}
          </p>
        </Block>

        <Block id={`${id}-makers`} title={t('about.makers.title')}>
          <p className={styles.text}>{t('about.makers.1')}</p>
          <p className={styles.text}>{t('about.makers.2')}</p>
          <p className={styles.text}>{t('about.makers.3')}</p>
          <p className={styles.text}>{t('about.makers.4')}</p>
          <p className={styles.text}>{t('about.makers.5')}</p>
          <p className={styles.text}>{t('about.makers.6')}</p>
          <p className={styles.callout}>
            <a className={styles.calloutLink} href={sponsorHref}>
              {t('about.makers.sponsor')}
            </a>
          </p>
          <p className={styles.text}>{t('about.closing')}</p>
          <p className={styles.signoff}>{t('about.signoff')}</p>
        </Block>

        <Block id={`${id}-contact`} title={t('about.contact.title')}>
          <p className={styles.text}>{t('about.contact.1')}</p>
          <p className={styles.text}>{t('about.contact.2')}</p>
          <p className={styles.text}>
            <a className={styles.email} href={`mailto:${EVENT.contact.email}`}>
              {EVENT.contact.email}
            </a>
          </p>
        </Block>
      </div>
    </section>
  );
}

interface BlockProps {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}

/** One section of the document: its heading, then its content. */
function Block({ id, title, children }: BlockProps) {
  return (
    <section className={styles.block} aria-labelledby={id}>
      <h3 className={styles.blockTitle} id={id}>
        {title}
      </h3>
      <div className={styles.blockBody}>{children}</div>
    </section>
  );
}
