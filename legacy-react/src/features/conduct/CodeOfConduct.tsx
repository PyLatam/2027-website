import { BrandShape, LarimarVeins } from '@/components/decor';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './CodeOfConduct.module.css';

const SHORT_RULES: readonly MessageKey[] = [
  'coc.short.1',
  'coc.short.2',
  'coc.short.3',
  'coc.short.4',
  'coc.short.5',
  'coc.short.6',
];

const LONG_RULES: readonly MessageKey[] = [
  'coc.long.1',
  'coc.long.2',
  'coc.long.3',
  'coc.long.4',
  'coc.long.5',
];

interface CodeOfConductProps {
  readonly id: string;
}

/**
 * The code of conduct, carried over from PyCon Latam 2019. It is the whole of
 * its own page, so its title is that page's `<h1>`. The way to ask for
 * help sits beside the rules, not after them, so it is never more than a
 * glance away.
 */
export function CodeOfConduct({ id }: CodeOfConductProps) {
  const { t } = useTranslation();
  const mailto = `mailto:${EVENT.conduct.email}`;

  return (
    <section className={styles.conduct} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.decor} aria-hidden="true">
        <LarimarVeins className={styles.veins} seed={7} count={7} />
        <BrandShape
          name="leaf-frond-01"
          color="var(--c-coral-300)"
          className={cx(styles.shape, styles.leafLeft)}
        />
        <BrandShape
          name="leaf-frond-02"
          color="var(--c-aqua-300)"
          className={cx(styles.shape, styles.leafRight)}
        />
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <h1 className={styles.title} id={`${id}-title`}>
            {t('coc.title')}
          </h1>
          <p className={styles.intro}>{t('coc.intro')}</p>
          <p className={styles.intro}>
            {t('coc.psf.lead')}
            <a href={EVENT.conduct.psfUrl} target="_blank" rel="noopener noreferrer">
              {t('coc.psf.link')}
            </a>
            {t('coc.psf.rest')}
          </p>
        </header>

        <div className={styles.rules}>
          <h2 className={styles.subtitle}>{t('coc.short.title')}</h2>
          <ul className={styles.shortList}>
            {SHORT_RULES.map((key) => (
              <li key={key} className={styles.shortItem}>
                {t(key)}
              </li>
            ))}
          </ul>

          <h2 className={styles.subtitle}>{t('coc.long.title')}</h2>
          <div className={styles.longText}>
            {LONG_RULES.map((key) => (
              <p key={key}>{t(key)}</p>
            ))}
          </div>
        </div>

        <aside className={styles.help} aria-labelledby={`${id}-help`}>
          <h2 className={styles.helpTitle} id={`${id}-help`}>
            {t('coc.help.title')}
          </h2>
          <p className={styles.helpText}>{t('coc.help.body')}</p>
          <a className={styles.helpEmail} href={mailto}>
            {EVENT.conduct.email}
          </a>
          <p className={styles.helpText}>{t('coc.help.followup')}</p>
        </aside>
      </div>
    </section>
  );
}
