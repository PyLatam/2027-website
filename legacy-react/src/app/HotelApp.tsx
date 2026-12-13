import { Hotel } from '@/features/hotel/Hotel';

import { SiteLayout } from './SiteLayout';

/** The conference-hotel page, served from `hotel/`. */
export function HotelApp() {
  return (
    <SiteLayout page="hotel">
      <Hotel id="hotel" />
    </SiteLayout>
  );
}
