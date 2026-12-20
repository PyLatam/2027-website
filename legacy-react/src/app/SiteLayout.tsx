import type { ReactNode } from 'react';

import { EditionSwitcher } from '@/components/ui/EditionSwitcher';
import { Footer } from '@/components/ui/Footer';
import { SiteHeader, type NavGroup } from '@/components/ui/SiteHeader';
import { EVENT } from '@/content/event';
import { interpolate } from '@/i18n/dictionary';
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

  // The code of conduct lives under "About", as it did on the 2019 site; the
  // sponsor page joins it there, since a third header link does not fit on
  // phones.
  const groups: readonly NavGroup[] = [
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
    {
      label: t('nav.about'),
      items: [
        {
          href: pageHref('about', { from: page, locale }),
          label: t('nav.overview'),
          current: page === 'about',
        },
        {
          href: pageHref('conduct', { from: page, locale }),
          label: t('nav.conduct'),
          current: page === 'conduct',
        },
        {
          href: pageHref('sponsor', { from: page, locale }),
          label: t('nav.becomeSponsor'),
          current: page === 'sponsor',
        },
      ],
    },
  ];

  const pastEditions = EVENT.pastEditions.map(({ year, url }) => ({ year, href: url }));

  // The footer lists the past editions as one more column.
  const footerGroups: readonly NavGroup[] = [
    ...groups,
    {
      label: t('nav.pastEditions'),
      items: pastEditions.map(({ year, href }) => ({
        href,
        label: interpolate(t('nav.pastEdition'), { year: String(year) }),
      })),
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
        besideBrand={
          <EditionSwitcher
            currentYear={EVENT.year}
            editions={pastEditions}
            label={t('editions.label')}
          />
        }
      />
      <main className={styles.main} id="main">
        {children}
      </main>
      <Footer groups={footerGroups} />
    </div>
  );
}
