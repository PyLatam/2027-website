import { About } from '@/features/about/About';
import { Hero } from '@/features/hero/Hero';
import { Venue } from '@/features/venue/Venue';
import { useTranslation } from '@/i18n/useTranslation';

import { HOME_SECTION, pageHref } from './routes';
import { SiteLayout } from './SiteLayout';

/** The home page: the announcement, where it happens, and what PyCon Latam is. */
export function App() {
  const { locale } = useTranslation();

  return (
    <SiteLayout page="home">
      <Hero />
      <Venue
        id={HOME_SECTION.venue}
        hotelHref={pageHref('hotel', { from: 'home', locale })}
      />
      <About
        id={HOME_SECTION.about}
        hotelHref={pageHref('hotel', { from: 'home', locale })}
        conductHref={pageHref('conduct', { from: 'home', locale })}
        sponsorHref={pageHref('sponsor', { from: 'home', locale })}
      />
    </SiteLayout>
  );
}
