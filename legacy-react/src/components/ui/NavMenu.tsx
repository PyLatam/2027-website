import { useId } from 'react';

import { cx } from '@/lib/cx';

import styles from './NavMenu.module.css';
import { useDisclosure } from './useDisclosure';

export interface NavItem {
  readonly href: string;
  readonly label: string;
  /** Marks the link to the page being shown. */
  readonly current?: boolean | undefined;
}

interface NavMenuProps {
  readonly label: string;
  readonly items: readonly NavItem[];
  readonly className?: string | undefined;
}

/**
 * A disclosure menu: a button that shows a short list of links. Plain links in
 * a list (not an ARIA `menu`), so every screen reader and keyboard treats them
 * as links. Closes on Escape, on a click outside, and when a link is followed.
 */
export function NavMenu({ label, items, className }: NavMenuProps) {
  const { open, setOpen, rootRef, buttonRef } = useDisclosure<HTMLDivElement>();
  const panelId = useId();
  const isCurrent = items.some((item) => item.current);

  return (
    <div className={cx(styles.menu, className)} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={cx(styles.button, isCurrent && styles.buttonCurrent)}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <svg className={styles.chevron} viewBox="0 0 12 8" aria-hidden="true">
          <path
            d="M1 1.5 6 6.5 11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul className={styles.panel} id={panelId} hidden={!open}>
        {items.map(({ href, label: itemLabel, current }) => (
          <li key={href}>
            <a
              className={styles.link}
              href={href}
              aria-current={current ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {itemLabel}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface NavLinkProps {
  readonly label: string;
  readonly href: string;
  readonly className?: string | undefined;
}

/** A top-level link that sits in the bar beside the menus and looks like them. */
export function NavLink({ label, href, className }: NavLinkProps) {
  return (
    <a className={cx(styles.button, styles.buttonLink, className)} href={href}>
      {label}
    </a>
  );
}
