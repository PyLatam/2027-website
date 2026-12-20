import { About } from '@/features/about/About';

import { SiteLayout } from './SiteLayout';
import { pageHref } from './routes';
import { useTranslation } from '@/i18n/useTranslation';

/** The "about PyCon Latam" page, served from `acerca/`. */
export function AboutApp() {
  const { locale } = useTranslation();

  return (
    <SiteLayout page="about">
      <About
        id="about"
        hotelHref={pageHref('hotel', { from: 'about', locale })}
        conductHref={pageHref('conduct', { from: 'about', locale })}
        sponsorHref={pageHref('sponsor', { from: 'about', locale })}
      />
    </SiteLayout>
  );
}
