import { BrandShape, LarimarVeins } from '@/components/decor';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './About.module.css';

interface AboutProps {
  readonly id: string;
}

/**
 * What PyCon Latam is, on the deep-ocean band.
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

          {/* Date and location are shown in the Hero and Footer */}
        </div>
      </div>
    </section>
  );
}
