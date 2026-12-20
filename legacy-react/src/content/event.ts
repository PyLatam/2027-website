/**
 * Event facts — the single source of truth for everything the site states
 * about PyCon Latam 2027. UI components must read from here, never inline
 * a date, a city or a URL.
 *
 * Locale-dependent wording lives in `src/i18n/dictionary.ts` instead.
 */

import type { MessageKey } from '@/i18n/dictionary';
import type { Locale } from '@/i18n/locales';

export interface EventVenue {
  /** The hotel that hosts the conference, as the hotel itself writes it. */
  readonly name: string;
  readonly city: string;
  /** Directions: the venue's place page on Google Maps. A link, never an embed. */
  readonly mapsUrl: string;
  /** Country name keyed by locale, resolved by the dictionary layer. */
  readonly countryKey: 'venue.country';
  /** Postal address lines, as the committee supplied them; the country follows. */
  readonly addressLines: readonly string[];
  /** The hotel's own site and photo gallery, in each language it publishes. */
  readonly websiteUrl: Readonly<Record<Locale, string>>;
  readonly galleryUrl: Readonly<Record<Locale, string>>;
  /** Nearby international airports, nearest first. */
  readonly airports: readonly Airport[];
}

/** An airport near the venue. Its name and travel time are dictionary keys. */
export interface Airport {
  /** IATA code, the same in every language. */
  readonly code: string;
  readonly nameKey: MessageKey;
  /** Travel time in words, and the same time in short form for display. */
  readonly timeKey: MessageKey;
  readonly shortTimeKey: MessageKey;
  /** The committee's recommended airport for international attendees. */
  readonly recommended?: boolean;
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
  /** General enquiries: the conference, sponsorship, anything else. */
  readonly contact: {
    readonly email: string;
  };
  /** Partner of the annual Python workshop for children. */
  readonly kidsWorkshopPartnerUrl: string;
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
    addressLines: [
      'Boulevard Turístico del Este, Km. 28, No. 74',
      'Macao, Punta Cana, La Altagracia',
    ],
    websiteUrl: {
      es: 'https://hotel.hardrock.com/punta-cana/es/',
      en: 'https://hotel.hardrock.com/punta-cana/',
    },
    galleryUrl: {
      es: 'https://hotel.hardrock.com/punta-cana/es/galeria.aspx',
      en: 'https://hotel.hardrock.com/punta-cana/gallery.aspx',
    },
    airports: [
      {
        code: 'PUJ',
        nameKey: 'venue.airport.puj.name',
        timeKey: 'venue.airport.puj.time',
        shortTimeKey: 'venue.airport.puj.short',
        recommended: true,
      },
      {
        code: 'LRM',
        nameKey: 'venue.airport.lrm.name',
        timeKey: 'venue.airport.lrm.time',
        shortTimeKey: 'venue.airport.lrm.short',
      },
      {
        code: 'SDQ',
        nameKey: 'venue.airport.sdq.name',
        timeKey: 'venue.airport.sdq.time',
        shortTimeKey: 'venue.airport.sdq.short',
      },
    ],
  },
  dates: {
    start: '2027-08-26',
    end: '2027-08-29',
    timeZone: 'America/Santo_Domingo',
  },
  canonicalUrl: 'https://2027.pylatam.org/',
  contact: {
    email: 'pyconlatam@gmail.com',
  },
  kidsWorkshopPartnerUrl: 'https://nuevofoundation.org/',
  conduct: {
    email: 'conducta@pylatam.org',
    psfUrl: 'https://policies.python.org/python.org/code-of-conduct/',
  },
  pastEditions: [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019].map((year) => ({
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
