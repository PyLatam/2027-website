import { useId } from 'react';

import { cx } from '@/lib/cx';

import styles from './EditionSwitcher.module.css';
import { useDisclosure } from './useDisclosure';

export interface EditionLink {
  readonly year: number;
  readonly href: string;
}

interface EditionSwitcherProps {
  /** The edition this site belongs to; shown on the button and atop the list. */
  readonly currentYear: number;
  /** Earlier editions, newest first. */
  readonly editions: readonly EditionLink[];
  /** Accessible name of the control. */
  readonly label: string;
  readonly className?: string | undefined;
}

/**
 * The year chip beside the logo: it shows this edition and opens a plain list
 * of years that lead to the earlier editions' own sites.
 */
export function EditionSwitcher({
  currentYear,
  editions,
  label,
  className,
}: EditionSwitcherProps) {
  const { open, setOpen, rootRef, buttonRef } = useDisclosure<HTMLDivElement>();
  const panelId = useId();

  return (
    <div className={cx(styles.switcher, className)} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.chip}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="visually-hidden">{label}: </span>
        {currentYear}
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

      <ul className={styles.list} id={panelId} hidden={!open} aria-label={label}>
        <li>
          <span className={cx(styles.year, styles.current)} aria-current="page">
            {currentYear}
          </span>
        </li>
        {editions.map(({ year, href }) => (
          <li key={year}>
            <a className={styles.year} href={href} onClick={() => setOpen(false)}>
              {year}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
