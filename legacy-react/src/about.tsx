import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AboutApp } from '@/app/AboutApp';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import '@/styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing #root element in acerca/index.html.');
}

createRoot(container).render(
  <StrictMode>
    <LocaleProvider titleKey="meta.about.title" descriptionKey="meta.about.description">
      <AboutApp />
    </LocaleProvider>
  </StrictMode>,
);
