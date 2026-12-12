import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { ConductApp } from '@/app/ConductApp';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import '@/styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing #root element in conducta/index.html.');
}

createRoot(container).render(
  <StrictMode>
    <LocaleProvider
      titleKey="meta.conduct.title"
      descriptionKey="meta.conduct.description"
    >
      <ConductApp />
    </LocaleProvider>
  </StrictMode>,
);
