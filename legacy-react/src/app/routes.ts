import type { Locale } from '@/i18n/locales';

/**
 * The site's pages. Each is its own static HTML entry (see `vite.config.ts`):
 * GitHub Pages has no client-side routing, so a page is a folder.
 */
export type Page = 'home' | 'about' | 'conduct' | 'hotel' | 'sponsor';

const PAGE_PATH: Record<Page, string> = {
  home: '',
  about: 'acerca/',
  conduct: 'conducta/',
  hotel: 'hotel/',
  sponsor: 'patrocinio/',
};

/** Section anchors on the home page. */
export const HOME_SECTION = {
  hero: 'content',
  about: 'about',
  venue: 'venue',
} as const;

/**
 * Link to a page (and optionally a section on it) that keeps the active
 * language. A link to a section of the page already open stays a bare hash, so
 * it scrolls instead of reloading.
 */
export function pageHref(
  target: Page,
  { from, locale, hash }: { from: Page; locale: Locale; hash?: string | undefined },
): string {
  if (target === from && hash) return `#${hash}`;
  const path = `${import.meta.env.BASE_URL}${PAGE_PATH[target]}?lang=${locale}`;
  return hash ? `${path}#${hash}` : path;
}
