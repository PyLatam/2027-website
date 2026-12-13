/**
 * Event facts — the single source of truth for everything the site states
 * about PyCon Latam 2027. UI components must read from here, never inline
 * a date, a city or a URL.
 *
 * Locale-dependent wording lives in `src/i18n/dictionary.ts` instead.
 */

export interface EventVenue {
  /** The hotel that hosts the conference, as the hotel itself writes it. */
  readonly name: string;
  readonly city: string;
  /** Directions: the venue's place page on Google Maps. A link, never an embed. */
  readonly mapsUrl: string;
  /** Country name keyed by locale, resolved by the dictionary layer. */
  readonly countryKey: 'venue.country';
}

export interface EventDates {
  /** ISO-8601 date (YYYY-MM-DD). `null` until the committee announces it. */
  readonly start: string | null;
  readonly end: string | null;
  /** IANA time zone of the venue. */
  readonly timeZone: string;
}

/** An earlier PyCon Latam and the address of its own site. */
export interface PastEdition {
  readonly year: number;
  readonly url: string;
}

export interface EventInfo {
  readonly name: string;
  readonly edition: number;
  readonly year: number;
  readonly venue: EventVenue;
  readonly dates: EventDates;
  readonly canonicalUrl: string;
  readonly conduct: {
    /** Where code-of-conduct reports go. */
    readonly email: string;
    /** The PSF code the event's own code is based on. */
    readonly psfUrl: string;
  };
  /**
   * Earlier editions, newest first, each at `YYYY.pylatam.org`. Listed by the
   * committee's choice even where the site is gone: as of December 2026 only
   * 2019, 2024 and 2025 answer, and 2020 was suspended (COVID-19).
   */
  readonly pastEditions: readonly PastEdition[];
  readonly social: {
    readonly x: string;
    readonly instagram: string;
    readonly linkedin: string;
    readonly facebook: string;
  };
}

export const EVENT: EventInfo = {
  name: 'PyCon Latam 2027',
  edition: 2027,
  year: 2027,
  venue: {
    name: 'Hard Rock Hotel & Casino Punta Cana',
    city: 'Punta Cana',
    mapsUrl:
      'https://www.google.com/maps/place/Hard+Rock+Hotel+%26+Casino+Punta+Cana/@18.7333654,-68.482749,17z',
    countryKey: 'venue.country',
  },
  dates: {
    start: '2027-08-26',
    end: '2027-08-29',
    timeZone: 'America/Santo_Domingo',
  },
  canonicalUrl: 'https://2027.pylatam.org/',
  conduct: {
    email: 'conducta@pylatam.org',
    psfUrl: 'https://policies.python.org/python.org/code-of-conduct/',
  },
  pastEditions: [2025, 2024, 2023, 2022, 2021, 2020, 2019].map((year) => ({
    year,
    url: `https://${year}.pylatam.org/`,
  })),
  social: {
    x: 'https://x.com/PyLatam',
    instagram: 'https://www.instagram.com/pyconlatam/',
    linkedin: 'https://www.linkedin.com/company/pylatam/',
    facebook: 'https://www.facebook.com/PyLatam/',
  },
} as const;
