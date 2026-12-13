import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { HotelApp } from '@/app/HotelApp';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import '@/styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing #root element in hotel/index.html.');
}

createRoot(container).render(
  <StrictMode>
    <LocaleProvider titleKey="meta.hotel.title" descriptionKey="meta.hotel.description">
      <HotelApp />
    </LocaleProvider>
  </StrictMode>,
);
