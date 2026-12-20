import { Sponsor } from '@/features/sponsor/Sponsor';

import { SiteLayout } from './SiteLayout';

/** The "become a sponsor" page, served from `patrocinio/`. */
export function SponsorApp() {
  return (
    <SiteLayout page="sponsor">
      <Sponsor id="sponsor" />
    </SiteLayout>
  );
}
