"""Event facts: the single source of truth for everything the site states
about PyCon Latam 2027. Templates read from here and never inline a date, a
city or a URL. Mirrors legacy-react/src/content/event.ts.

Locale-dependent wording lives in `core.dictionary` instead.
"""

from dataclasses import dataclass

from core.locales import Locale


@dataclass(frozen=True, slots=True)
class Airport:
    """An airport near the venue. Its name and travel time are dictionary keys."""

    # IATA code, the same in every language.
    code: str
    name_key: str
    # Travel time in words, and the same time in short form for display.
    time_key: str
    short_time_key: str
    # The committee's recommended airport for international attendees.
    recommended: bool = False


@dataclass(frozen=True, slots=True)
class EventVenue:
    # The hotel that hosts the conference, as the hotel itself writes it.
    name: str
    city: str
    # Directions: the venue's place page on Google Maps. A link, never an embed.
    maps_url: str
    # Country name, resolved by the dictionary.
    country_key: str
    # Postal address lines, as the committee supplied them; the country follows.
    address_lines: tuple[str, ...]
    # The hotel's own site and photo gallery, in each language it publishes.
    website_url: dict[Locale, str]
    gallery_url: dict[Locale, str]
    # Nearby international airports, nearest first.
    airports: tuple[Airport, ...]


@dataclass(frozen=True, slots=True)
class EventDates:
    # ISO-8601 dates (YYYY-MM-DD). `None` until the committee announces them.
    start: str | None
    end: str | None
    # IANA time zone of the venue.
    time_zone: str


@dataclass(frozen=True, slots=True)
class EventConduct:
    # Where code-of-conduct reports go.
    email: str
    # The PSF code the event's own code is based on.
    psf_url: str


@dataclass(frozen=True, slots=True)
class PastEdition:
    """An earlier PyCon Latam and the address of its own site."""

    year: int
    url: str


@dataclass(frozen=True, slots=True)
class EventSocial:
    x: str
    instagram: str
    linkedin: str
    facebook: str


@dataclass(frozen=True, slots=True)
class EventInfo:
    name: str
    edition: int
    year: int
    country_code: str
    venue: EventVenue
    dates: EventDates
    canonical_url: str
    # General enquiries: the conference, sponsorship, anything else.
    contact_email: str
    # The sponsorship prospectus. The "Sponsors" menu lists it only when set.
    sponsor_prospectus_url: str | None
    # Partner of the annual Python workshop for children.
    kids_workshop_partner_url: str
    conduct: EventConduct
    # Earlier editions, newest first, each at `YYYY.pylatam.org`. Listed by the
    # committee's choice even where the site is gone: as of December 2026 only
    # 2019, 2024 and 2025 answer, and 2020 was suspended (COVID-19).
    past_editions: tuple[PastEdition, ...]
    social: EventSocial

    @property
    def city(self) -> str:
        return self.venue.city


EVENT = EventInfo(
    name="PyCon Latam 2027",
    edition=2027,
    year=2027,
    country_code="DO",
    venue=EventVenue(
        name="Hard Rock Hotel & Casino Punta Cana",
        city="Punta Cana",
        maps_url=(
            "https://www.google.com/maps/place/Hard+Rock+Hotel+%26+Casino+Punta+Cana"
            "/@18.7333654,-68.482749,17z"
        ),
        country_key="venue.country",
        address_lines=(
            "Boulevard Turístico del Este, Km. 28, No. 74",
            "Macao, Punta Cana, La Altagracia",
        ),
        website_url={
            "es": "https://hotel.hardrock.com/punta-cana/es/",
            "en": "https://hotel.hardrock.com/punta-cana/",
        },
        gallery_url={
            "es": "https://hotel.hardrock.com/punta-cana/es/galeria.aspx",
            "en": "https://hotel.hardrock.com/punta-cana/gallery.aspx",
        },
        airports=(
            Airport(
                code="PUJ",
                name_key="venue.airport.puj.name",
                time_key="venue.airport.puj.time",
                short_time_key="venue.airport.puj.short",
                recommended=True,
            ),
            Airport(
                code="LRM",
                name_key="venue.airport.lrm.name",
                time_key="venue.airport.lrm.time",
                short_time_key="venue.airport.lrm.short",
            ),
            Airport(
                code="SDQ",
                name_key="venue.airport.sdq.name",
                time_key="venue.airport.sdq.time",
                short_time_key="venue.airport.sdq.short",
            ),
        ),
    ),
    dates=EventDates(
        start="2027-08-26",
        end="2027-08-29",
        time_zone="America/Santo_Domingo",
    ),
    canonical_url="https://2027.pylatam.org/",
    contact_email="pyconlatam@gmail.com",
    # A Canva view link for now; swap it for the PDF once the committee sends it.
    sponsor_prospectus_url=("https://www.canva.com/design/DAHeHeEcKWg/v0ht0uM66RXMCc2ynAo5eA/view"),
    kids_workshop_partner_url="https://nuevofoundation.org/",
    conduct=EventConduct(
        email="conducta@pylatam.org",
        psf_url="https://policies.python.org/python.org/code-of-conduct/",
    ),
    past_editions=tuple(
        PastEdition(year=year, url=f"https://{year}.pylatam.org/")
        for year in (2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019)
    ),
    social=EventSocial(
        x="https://x.com/PyLatam",
        instagram="https://www.instagram.com/pyconlatam/",
        linkedin="https://www.linkedin.com/company/pylatam/",
        facebook="https://www.facebook.com/PyLatam/",
    ),
)
