import { About } from '@/features/about/About';
import { Hero } from '@/features/hero/Hero';
import { Venue } from '@/features/venue/Venue';
import { useTranslation } from '@/i18n/useTranslation';

import { HOME_SECTION, pageHref } from './routes';
import { SiteLayout } from './SiteLayout';

/** The home page: the announcement, what PyCon Latam is, and where. */
export function App() {
  const { locale } = useTranslation();

  return (
    <SiteLayout page="home">
      <Hero />
      <About id={HOME_SECTION.about} />
      <Venue
        id={HOME_SECTION.venue}
        hotelHref={pageHref('hotel', { from: 'home', locale })}
      />
    </SiteLayout>
  );
}
