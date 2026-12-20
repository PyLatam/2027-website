import { BrandShape } from '@/components/decor';
import { cx } from '@/lib/cx';

import styles from './HeroForeground.module.css';

/**
 * The designer's own fronds, growing in from the bottom corners of a flat
 * poster scene.
 *
 * Generated artwork gives itself away most in the foreground, where leaves
 * and flowers are large and close; so a poster scene is generated with an
 * empty foreground and these official shapes (from the key art, never
 * redrawn) stand in front of it instead. Fronds only: plants grow on a
 * beach, corals do not.
 */
export function HeroForeground() {
  return (
    <div className={styles.foreground} aria-hidden="true">
      <BrandShape
        name="leaf-frond-01"
        color="var(--c-tangerine-500)"
        className={cx(styles.frond, styles.leftBack)}
      />
      <BrandShape
        name="leaf-frond-01"
        color="var(--c-aqua-500)"
        className={cx(styles.frond, styles.leftFront)}
      />
      <BrandShape
        name="leaf-frond-01"
        color="var(--c-coral-500)"
        className={cx(styles.frond, styles.rightBack)}
      />
      <BrandShape
        name="leaf-frond-01"
        color="var(--c-aqua-600)"
        className={cx(styles.frond, styles.rightFront)}
      />
    </div>
  );
}
