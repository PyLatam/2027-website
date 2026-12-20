import { BrandShape, LarimarVeins } from '@/components/decor';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import { Glance } from './Glance';
import styles from './AboutTeaser.module.css';

interface AboutTeaserProps {
  readonly id: string;
  /** The about page, resolved by the app shell (it owns the routes). */
  readonly aboutHref: string;
}

/**
 * The home page's taste of PyCon Latam, on the deep-ocean band: one line,
 * one paragraph and the figures, with the whole story on the about page.
 */
export function AboutTeaser({ id, aboutHref }: AboutTeaserProps) {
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
        <div>
          <h2 className={styles.title} id={`${id}-title`}>
            {t('about.title')}
          </h2>
          <p className={styles.lead}>{t('about.lead')}</p>
          <p className={styles.text}>{t('about.what.1')}</p>
          <ButtonLink href={aboutHref} className={styles.more}>
            {t('about.more')}
          </ButtonLink>
        </div>

        <Glance tone="deep" compact />
      </div>
    </section>
  );
}
