import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { LocaleContext, type LocaleContextValue } from './LocaleContext';
import { DICTIONARIES, interpolate, type MessageKey } from './dictionary';
import { detectLocale, persistLocale } from './detectLocale';
import { LOCALE_TAGS, type Locale } from './locales';

interface LocaleProviderProps {
  readonly children: ReactNode;
  /** The page's own `<title>` and description. Default: the home page's. */
  readonly titleKey?: MessageKey | undefined;
  readonly descriptionKey?: MessageKey | undefined;
}

/**
 * Owns the active locale: resolves it on first paint, persists the visitor's
 * choice, and keeps the document metadata (`lang`, title, description) in sync
 * so screen readers and crawlers see the same language as the page.
 */
export function LocaleProvider({
  children,
  titleKey = 'meta.title',
  descriptionKey = 'meta.description',
}: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
  }, []);

  const t = useCallback(
    (key: MessageKey, values?: Readonly<Record<string, string>>) =>
      interpolate(DICTIONARIES[locale][key], values),
    [locale],
  );

  useEffect(() => {
    const { documentElement } = document;
    documentElement.lang = LOCALE_TAGS[locale];
    document.title = DICTIONARIES[locale][titleKey];

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (description) {
      description.content = DICTIONARIES[locale][descriptionKey];
    }
  }, [locale, titleKey, descriptionKey]);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
