import { CodeOfConduct } from '@/features/conduct/CodeOfConduct';

import { SiteLayout } from './SiteLayout';

/** The code-of-conduct page, served from `conducta/`. */
export function ConductApp() {
  return (
    <SiteLayout page="conduct">
      <CodeOfConduct id="code-of-conduct" />
    </SiteLayout>
  );
}
