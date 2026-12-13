import type { ReactNode } from 'react';

import { Footer } from '@/components/ui/Footer';
import { SiteHeader, type NavGroup } from '@/components/ui/SiteHeader';
import { useTranslation } from '@/i18n/useTranslation';

import { HOME_SECTION, pageHref, type Page } from './routes';
import styles from './App.module.css';

interface SiteLayoutProps {
  readonly page: Page;
  readonly children: ReactNode;
}

/** The frame every page shares: skip link, sticky header, main, footer. */
export function SiteLayout({ page, children }: SiteLayoutProps) {
  const { locale, t } = useTranslation();

  // The code of conduct lives under "About", as it did on the 2019 site.
  const groups: readonly NavGroup[] = [
    {
      label: t('nav.about'),
      items: [
        {
          href: pageHref('home', { from: page, locale, hash: HOME_SECTION.about }),
          label: t('nav.overview'),
        },
        {
          href: pageHref('conduct', { from: page, locale }),
          label: t('nav.conduct'),
          current: page === 'conduct',
        },
      ],
    },
    {
      label: t('nav.venue'),
      href: pageHref('home', { from: page, locale, hash: HOME_SECTION.venue }),
      items: [
        {
          href: pageHref('home', { from: page, locale, hash: HOME_SECTION.venue }),
          label: t('nav.venueOverview'),
        },
        {
          href: pageHref('hotel', { from: page, locale }),
          label: t('nav.hotel'),
          current: page === 'hotel',
        },
      ],
    },
  ];

  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main">
        {t('skip.toContent')}
      </a>
      <SiteHeader
        groups={groups}
        homeHref={pageHref('home', { from: page, locale, hash: HOME_SECTION.hero })}
      />
      <main className={styles.main} id="main">
        {children}
      </main>
      <Footer groups={groups} />
    </div>
  );
}
