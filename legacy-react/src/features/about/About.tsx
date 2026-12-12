import { BrandShape, LarimarVeins } from '@/components/decor';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './About.module.css';

interface AboutProps {
  readonly id: string;
}

/**
 * What PyCon Latam is, on the deep-ocean band. The facts are the two the
 * committee has confirmed, read from `EVENT` and the dictionary, never
 * restated here.
 */
export function About({ id }: AboutProps) {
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

        <div className={styles.body}>
          <p className={styles.text}>{t('about.body')}</p>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt className={styles.factLabel}>{t('about.where')}</dt>
              <dd className={styles.factValue}>
                {EVENT.venue.city}, {t(EVENT.venue.countryKey)}
              </dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factLabel}>{t('about.when')}</dt>
              <dd className={styles.factValue}>{t('hero.dates')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
