import { cx } from '@/lib/cx';
import type { MessageKey } from '@/i18n/dictionary';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './Glance.module.css';

/** Figures stated in the committee's documents, nothing derived. */
const FIGURES: readonly (readonly [value: MessageKey, label: MessageKey])[] = [
  ['about.glance.since.value', 'about.glance.since.label'],
  ['about.glance.days.value', 'about.glance.days.label'],
  ['about.glance.tracks.value', 'about.glance.tracks.label'],
  ['about.glance.keynotes.value', 'about.glance.keynotes.label'],
];

interface GlanceProps {
  /** `deep`: on the dark ocean band. `light`: on the pale page ground. */
  readonly tone: 'deep' | 'light';
  /** Keep two columns at every width, for a half-width slot. */
  readonly compact?: boolean | undefined;
  readonly className?: string | undefined;
}

/** Four tiles with a big figure each: PyCon Latam 2027 at a glance. */
export function Glance({ tone, compact = false, className }: GlanceProps) {
  const { t } = useTranslation();

  return (
    <dl
      className={cx(styles.glance, styles[tone], compact && styles.compact, className)}
      aria-label={t('about.glance.label')}
    >
      {FIGURES.map(([value, label]) => (
        <div key={value} className={styles.tile}>
          <dt className={styles.label}>{t(label)}</dt>
          <dd className={styles.value}>{t(value)}</dd>
        </div>
      ))}
    </dl>
  );
}
