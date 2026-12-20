import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import { Glance } from './Glance';
import styles from './About.module.css';

const TRACKS: readonly (readonly [title: MessageKey, text: MessageKey])[] = [
  ['about.track.es.title', 'about.track.es.text'],
  ['about.track.en.title', 'about.track.en.text'],
  ['about.track.ai.title', 'about.track.ai.text'],
];

interface DateRow {
  readonly day: MessageKey;
  readonly label: MessageKey;
  readonly when: MessageKey;
  readonly note?: MessageKey;
}

const DATES: readonly DateRow[] = [
  { day: 'about.date.1.day', label: 'about.date.1.label', when: 'about.date.1.when' },
  { day: 'about.date.2.day', label: 'about.date.2.label', when: 'about.date.2.when' },
  {
    day: 'about.date.3.day',
    label: 'about.date.3.label',
    when: 'about.date.3.when',
    note: 'about.date.3.note',
  },
];

interface AboutProps {
  readonly id: string;
  /** Pages the copy links to, resolved by the app shell (it owns the routes). */
  readonly hotelHref: string;
  readonly conductHref: string;
  readonly sponsorHref: string;
}

/**
 * The committee's "About" document, in its order, as its own page: what
 * PyCon Latam is, the programme, the dates, who attends, who makes it
 * possible, and how to get in touch. Its question is the page's `<h1>`.
 */
export function About({ id, hotelHref, conductHref, sponsorHref }: AboutProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.about} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={83} count={7} />
        <BrandShape
          name="leaf-frond-trio"
          color="var(--c-aqua-300)"
          className={cx(styles.shape, styles.leafRight)}
        />
        <BrandShape
          name="coral-branch"
          color="var(--c-coral-300)"
          className={cx(styles.shape, styles.coralLeft)}
        />
      </div>

      <div className={styles.inner}>
        {/* --- what PyCon Latam is ------------------------------------- */}
        <header className={styles.heading}>
          <p className={styles.eyebrow}>{t('about.title')}</p>
          <h1 className={styles.title} id={`${id}-title`}>
            {t('about.what.title')}
          </h1>
          <p className={styles.lead}>{t('about.lead')}</p>
          <p className={styles.text}>
            {t('about.what.intro.lead')}
            <a className={styles.link} href={hotelHref}>
              {EVENT.venue.name}
            </a>
            {t('about.what.intro.rest')}
          </p>
        </header>

        <Glance tone="light" />

        <div className={styles.split}>
          <div>
            <p className={styles.text}>{t('about.what.1')}</p>
            <p className={styles.text}>{t('about.what.2')}</p>
          </div>
          <p className={styles.quote}>{t('about.what.3')}</p>
        </div>

        {/* --- the programme, on deep water ---------------------------- */}
        <section className={styles.program} aria-labelledby={`${id}-happens`}>
          <h2 className={styles.deepTitle} id={`${id}-happens`}>
            {t('about.happens.title')}
          </h2>
          <div className={styles.prose}>
            <p className={styles.deepText}>{t('about.happens.1')}</p>
            <p className={styles.deepText}>{t('about.happens.2')}</p>
            <p className={cx(styles.deepText, styles.deepStrong)}>
              {t('about.tracks.intro')}
            </p>
          </div>

          <ol className={styles.tracks}>
            {TRACKS.map(([title, text], index) => (
              <li key={title} className={styles.track}>
                <span className={styles.trackNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.trackTitle}>{t(title)}</span>
                <span className={styles.trackText}>{t(text)}</span>
              </li>
            ))}
          </ol>

          <p className={cx(styles.deepText, styles.prose)}>{t('about.happens.3')}</p>
        </section>

        <div className={styles.split}>
          <aside className={styles.kids} aria-labelledby={`${id}-kids`}>
            <h2 className={styles.kidsTitle} id={`${id}-kids`}>
              {t('about.kids.title')}
            </h2>
            <p className={styles.kidsText}>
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
          </aside>
          <p className={styles.text}>{t('about.happens.4')}</p>
        </div>

        {/* --- dates, as calendar cards -------------------------------- */}
        <section aria-labelledby={`${id}-dates`}>
          <h2 className={styles.subtitle} id={`${id}-dates`}>
            {t('about.dates.title')}
          </h2>
          <ol className={styles.dates}>
            {DATES.map(({ day, label, when, note }) => (
              <li key={label} className={styles.date}>
                <span className={styles.calendar} aria-hidden="true">
                  <span className={styles.calendarDay}>{t(day)}</span>
                  <span className={styles.calendarMonth}>{t('about.date.month')}</span>
                </span>
                <span className={styles.dateBody}>
                  <span className={styles.dateLabel}>{t(label)}</span>
                  <span className={styles.dateWhen}>{t(when)}</span>
                  {note && <span className={styles.dateNote}>{t(note)}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* --- who attends --------------------------------------------- */}
        <section className={styles.block} aria-labelledby={`${id}-who`}>
          <h2 className={styles.subtitle} id={`${id}-who`}>
            {t('about.who.title')}
          </h2>
          <div className={styles.blockBody}>
            <p className={styles.text}>{t('about.who.1')}</p>
            <p className={styles.text}>{t('about.who.2')}</p>
            <p className={styles.text}>{t('about.who.3')}</p>
            <p className={styles.text}>{t('about.who.4')}</p>
            <p className={cx(styles.text, styles.note)}>
              {t('about.who.conduct.lead')}
              <a className={styles.link} href={conductHref}>
                {t('about.who.conduct.link')}
              </a>
              {t('about.who.conduct.rest')}
            </p>
          </div>
        </section>

        {/* --- who makes it possible ----------------------------------- */}
        <section className={styles.block} aria-labelledby={`${id}-makers`}>
          <h2 className={styles.subtitle} id={`${id}-makers`}>
            {t('about.makers.title')}
          </h2>
          <div className={styles.blockBody}>
            <p className={styles.text}>{t('about.makers.1')}</p>
            <p className={styles.text}>{t('about.makers.2')}</p>
            <p className={styles.text}>{t('about.makers.3')}</p>
            <p className={styles.text}>{t('about.makers.4')}</p>
            <p className={styles.text}>{t('about.makers.5')}</p>
            <p className={styles.text}>{t('about.makers.6')}</p>
            <div className={styles.sponsorCard}>
              <p className={styles.sponsorText}>{t('about.makers.sponsor')}</p>
              <ButtonLink href={sponsorHref} className={styles.sponsorLink}>
                {t('nav.becomeSponsor')}
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* --- closing and contact ------------------------------------- */}
        <section className={styles.contact} aria-labelledby={`${id}-contact`}>
          <p className={styles.closing}>{t('about.closing')}</p>
          <p className={styles.signoff}>{t('about.signoff')}</p>
          <h2 className={styles.contactTitle} id={`${id}-contact`}>
            {t('about.contact.title')}
          </h2>
          <p className={styles.contactText}>{t('about.contact.1')}</p>
          <p className={styles.contactText}>{t('about.contact.2')}</p>
          <ButtonLink href={`mailto:${EVENT.contact.email}`} className={styles.mailLink}>
            {EVENT.contact.email}
          </ButtonLink>
        </section>
      </div>
    </section>
  );
}
