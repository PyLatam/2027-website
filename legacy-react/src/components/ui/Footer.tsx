import { BrandMark } from '@/components/decor';
import { EVENT } from '@/content/event';
import { cx } from '@/lib/cx';
import { useTranslation } from '@/i18n/useTranslation';

import type { NavGroup } from './SiteHeader';
import { IconFacebook, IconInstagram, IconLinkedIn, IconX } from './SocialIcons';
import styles from './Footer.module.css';

interface FooterProps {
  /** The same menus the header shows, one column each. */
  readonly groups: readonly NavGroup[];
  readonly className?: string | undefined;
}

export function Footer({ groups, className }: FooterProps) {
  const { t } = useTranslation();

  const socialLinks = [
    { name: t('social.x'), href: EVENT.social.x, Icon: IconX },
    { name: t('social.instagram'), href: EVENT.social.instagram, Icon: IconInstagram },
    { name: t('social.linkedin'), href: EVENT.social.linkedin, Icon: IconLinkedIn },
    { name: t('social.facebook'), href: EVENT.social.facebook, Icon: IconFacebook },
  ];

  return (
    <footer className={cx(styles.footer, className)}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.lockup}>
            <BrandMark title={t('logo.alt')} className={styles.mark} />
            <span className={styles.wordmark} aria-hidden="true">
              <span className={styles.name}>{t('brand.name')}</span>
              <span className={styles.place}>{t('brand.place')}</span>
            </span>
          </div>
          <p className={styles.facts}>
            {EVENT.venue.city}, {t(EVENT.venue.countryKey)}
            <br />
            {t('hero.dates')}
          </p>
        </div>

        {groups.map(({ label: groupLabel, items }) => (
          <nav key={groupLabel} className={styles.column} aria-label={groupLabel}>
            <h2 className={styles.columnTitle}>{groupLabel}</h2>
            <ul className={styles.links}>
              {items.map(({ href, label, current }) => (
                <li key={href}>
                  <a
                    className={styles.link}
                    href={href}
                    aria-current={current ? 'page' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>{t('footer.contact')}</h2>
          <p className={styles.contactLabel}>{t('footer.generalContact')}</p>
          <a className={styles.link} href={`mailto:${EVENT.contact.email}`}>
            {EVENT.contact.email}
          </a>
          <p className={cx(styles.contactLabel, styles.contactLabelNext)}>
            {t('footer.conductContact')}
          </p>
          <a className={styles.link} href={`mailto:${EVENT.conduct.email}`}>
            {EVENT.conduct.email}
          </a>

          <ul className={styles.socialList} aria-label={t('social.label')}>
            {socialLinks.map(({ name, href, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                >
                  <Icon className={styles.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={styles.copyright}>
          &copy; {EVENT.year} {EVENT.name}. {t('footer.rights')}
        </span>
      </div>
    </footer>
  );
}
