import { cx } from '@/lib/cx';

import styles from './FloatingParticles.module.css';

/**
 * Warm, dust-like particles that drift through the hero.
 *
 * They live in a dedicated layer so their z-index never conflicts with the
 * key art or the headline. Each particle is a tiny SVG <circle> sized and
 * coloured with design tokens — nothing to import at runtime.
 */
export function FloatingParticles() {
  return (
    <div className={styles.layer} aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => {
        /* Alternate between warm "sun-dust" and cool "water-reflection" palettes. */
        const palette = i % 3 === 0 ? styles.sun : styles.water;
        /* Stagger positions across the horizontal space. */
        const pos = `pos${i % 10}` as const;

        return (
          <span key={i} className={cx(styles.particle, palette, pos)}>
            {/* Tiny SVG dot that scales cleanly at any resolution. */}
            <svg width="8" height="8" viewBox="0 0 8 8" className={styles.dot}>
              <circle cx="4" cy="4" r="3" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
