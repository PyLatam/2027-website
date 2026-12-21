import { AboutTeaser } from '@/features/about/AboutTeaser';
import { Hero } from '@/features/hero/Hero';
import { HERO_TONE } from '@/features/hero/scenes';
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
        tone={HERO_TONE}
        hotelHref={pageHref('hotel', { from: 'home', locale })}
      />
      <AboutTeaser
        id={HOME_SECTION.about}
        aboutHref={pageHref('about', { from: 'home', locale })}
      />
    </SiteLayout>
  );
}
