"""The lists of dictionary keys the page sections loop over.

Each mirrors a constant in a React component (named beside it), in the same
order. Templates read them from the context (`landing.views`), look each key up
with `{% t %}`, and never inline copy.
"""

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Pair:
    """A title (or value) key and the text (or label) key that goes with it."""

    title: str
    text: str


@dataclass(frozen=True, slots=True)
class DateRow:
    day: str
    label: str
    when: str
    note: str | None = None


@dataclass(frozen=True, slots=True)
class Photo:
    # File under static/img/venue/.
    file: str
    alt_key: str


def _pairs(prefix: str, count: int) -> tuple[Pair, ...]:
    return tuple(Pair(f"{prefix}.{n}.title", f"{prefix}.{n}.text") for n in range(1, count + 1))


# Glance.tsx `FIGURES`: (value, label).
GLANCE = tuple(
    Pair(f"about.glance.{name}.value", f"about.glance.{name}.label")
    for name in ("since", "days", "tracks", "keynotes")
)

# About.tsx `TRACKS`, numbered 01, 02, 03 on the page.
TRACKS = tuple(
    Pair(f"about.track.{name}.title", f"about.track.{name}.text") for name in ("es", "en", "ai")
)

# About.tsx `DATES`.
DATES = (
    DateRow("about.date.1.day", "about.date.1.label", "about.date.1.when"),
    DateRow("about.date.2.day", "about.date.2.label", "about.date.2.when"),
    DateRow("about.date.3.day", "about.date.3.label", "about.date.3.when", "about.date.3.note"),
)

# Hotel.tsx `SPACE_PHOTOS`: where the conference itself happens.
SPACE_PHOTOS = (
    Photo("space-ballroom.jpg", "hotel.photo.ballroom"),
    Photo("space-event-room.jpg", "hotel.photo.eventRoom"),
    Photo("space-foyer.jpg", "hotel.photo.foyer"),
)

# Hotel.tsx `RESORT_PHOTOS`: the resort around it.
RESORT_PHOTOS = (
    Photo("resort-pool-beach.jpg", "hotel.photo.poolBeach"),
    Photo("resort-terrace.jpg", "hotel.photo.terrace"),
    Photo("resort-suite.jpg", "hotel.photo.suite"),
)

# Hotel.tsx `ESSENTIALS`.
ESSENTIALS = _pairs("hotel.essential", 6)

# Sponsor.tsx `REASONS`.
REASONS = _pairs("sponsor.why", 6)

# Sponsor.tsx `PRODUCTION`.
PRODUCTION = tuple(f"sponsor.fund.production.{n}" for n in range(1, 5))

# CodeOfConduct.tsx `SHORT_RULES` and `LONG_RULES`.
SHORT_RULES = tuple(f"coc.short.{n}" for n in range(1, 7))
LONG_RULES = tuple(f"coc.long.{n}" for n in range(1, 6))

# Paragraph keys of the About page's longer runs (About.tsx writes each out).
WHO = tuple(f"about.who.{n}" for n in range(1, 5))
MAKERS = tuple(f"about.makers.{n}" for n in range(1, 7))

COPY = {
    "glance_figures": GLANCE,
    "tracks": TRACKS,
    "dates": DATES,
    "space_photos": SPACE_PHOTOS,
    "resort_photos": RESORT_PHOTOS,
    "essentials": ESSENTIALS,
    "reasons": REASONS,
    "production": PRODUCTION,
    "short_rules": SHORT_RULES,
    "long_rules": LONG_RULES,
    "who_paragraphs": WHO,
    "makers_paragraphs": MAKERS,
}
