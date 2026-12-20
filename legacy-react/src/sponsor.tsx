import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { SponsorApp } from '@/app/SponsorApp';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import '@/styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing #root element in patrocinio/index.html.');
}

createRoot(container).render(
  <StrictMode>
    <LocaleProvider
      titleKey="meta.sponsor.title"
      descriptionKey="meta.sponsor.description"
    >
      <SponsorApp />
    </LocaleProvider>
  </StrictMode>,
);
