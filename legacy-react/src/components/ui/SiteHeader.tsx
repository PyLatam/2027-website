import { BrandMark } from '@/components/decor';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import { LanguageSwitcher } from './LanguageSwitcher';
import { NavMenu, type NavItem } from './NavMenu';
import styles from './SiteHeader.module.css';

export interface NavGroup {
  readonly label: string;
  readonly items: readonly NavItem[];
}

interface SiteHeaderProps {
  /** Menus of links, already translated and resolved by the layout. */
  readonly groups: readonly NavGroup[];
  readonly homeHref: string;
  readonly className?: string | undefined;
}

/**
 * Sticky top bar, one row at every width: the horizontal lockup (mark + two
 * script lines, blue over coral as the brand manual sets them), the menus and
 * the language toggle, on the deep-ocean ground under the manual's yellow rule.
 */
export function SiteHeader({ groups, homeHref, className }: SiteHeaderProps) {
  const { t } = useTranslation();

  return (
    <header className={cx(styles.header, className)}>
      <div className={styles.inner}>
        <a className={styles.brand} href={homeHref}>
          <BrandMark title={t('logo.alt')} className={styles.mark} />
          <span className={styles.wordmark} aria-hidden="true">
            <span className={styles.name}>{t('brand.name')}</span>
            <span className={styles.place}>{t('brand.place')}</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label={t('nav.label')}>
          {groups.map(({ label, items }) => (
            <NavMenu key={label} label={label} items={items} />
          ))}
        </nav>

        <LanguageSwitcher tone="dark" />
      </div>
    </header>
  );
}
