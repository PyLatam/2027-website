import { About } from '@/features/about/About';
import { Hero } from '@/features/hero/Hero';

import { HOME_SECTION } from './routes';
import { SiteLayout } from './SiteLayout';

/** The home page: the announcement, then what PyCon Latam is. */
export function App() {
  return (
    <SiteLayout page="home">
      <Hero />
      <About id={HOME_SECTION.about} />
    </SiteLayout>
  );
}
