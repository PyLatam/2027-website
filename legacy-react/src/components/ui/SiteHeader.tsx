import type { ReactNode } from 'react';

import { BrandMark } from '@/components/decor';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import { LanguageSwitcher } from './LanguageSwitcher';
import { NavLink, NavMenu, type NavItem } from './NavMenu';
import styles from './SiteHeader.module.css';

export interface NavGroup {
  readonly label: string;
  readonly items: readonly NavItem[];
  /**
   * When set, the header shows the group as one direct link to this address
   * instead of a menu. The footer still lists every item in a column.
   */
  readonly href?: string | undefined;
}

interface SiteHeaderProps {
  /** Menus of links, already translated and resolved by the layout. */
  readonly groups: readonly NavGroup[];
  readonly homeHref: string;
  /** A control that sits right beside the logo (the edition switcher). */
  readonly besideBrand?: ReactNode;
  readonly className?: string | undefined;
}

/**
 * Sticky top bar, one row at every width: the horizontal lockup (mark + two
 * script lines, blue over coral as the brand manual sets them), the menus and
 * the language toggle, on the deep-ocean ground under the manual's yellow rule.
 */
export function SiteHeader({
  groups,
  homeHref,
  besideBrand,
  className,
}: SiteHeaderProps) {
  const { t } = useTranslation();

  return (
    <header className={cx(styles.header, className)}>
      <div className={styles.inner}>
        <div className={styles.start}>
          <a className={styles.brand} href={homeHref}>
            <BrandMark title={t('logo.alt')} className={styles.mark} />
            <span className={styles.wordmark} aria-hidden="true">
              <span className={styles.name}>{t('brand.name')}</span>
              <span className={styles.place}>{t('brand.place')}</span>
            </span>
          </a>
          {besideBrand}
        </div>

        <nav className={styles.nav} aria-label={t('nav.label')}>
          {groups.map(({ label, items, href }) =>
            href ? (
              <NavLink key={label} label={label} href={href} />
            ) : (
              <NavMenu key={label} label={label} items={items} />
            ),
          )}
        </nav>

        <LanguageSwitcher tone="dark" />
      </div>
    </header>
  );
}
