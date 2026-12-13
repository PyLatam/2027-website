import type { ReactNode } from 'react';

import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './ButtonLink.module.css';

interface ButtonLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  /** `solid`: sun-yellow fill, the main action. `outline`: the second one. */
  readonly variant?: 'solid' | 'outline' | undefined;
  /** Opens in a new tab and tells screen-reader users so. */
  readonly external?: boolean | undefined;
  readonly className?: string | undefined;
}

/** A link that looks like a pill button: for actions that navigate. */
export function ButtonLink({
  href,
  children,
  variant = 'solid',
  external = false,
  className,
}: ButtonLinkProps) {
  const { t } = useTranslation();

  return (
    <a
      className={cx(styles.button, styles[variant], className)}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span className="visually-hidden"> {t('link.newTab')}</span>}
    </a>
  );
}
