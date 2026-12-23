"""The site's pages and the menus every page shares.

Port of legacy-react/src/app/routes.ts and the menu groups in
`SiteLayout.tsx`. Each page is its own URL (`landing.urls`); a link keeps the
active language through `?lang=`, and a link to a section of the page already
open stays a bare hash, so it scrolls instead of reloading.
"""

from dataclasses import dataclass, field
from typing import Literal

from core.content import EVENT
from core.dictionary import translate
from core.locales import LOCALE_PARAM, Locale

Page = Literal["home", "about", "conduct", "hotel", "sponsor"]

PAGE_PATH: dict[Page, str] = {
    "home": "",
    "about": "acerca/",
    "conduct": "conducta/",
    "hotel": "hotel/",
    "sponsor": "patrocinio/",
}

# Section anchors on the home page.
HOME_SECTION = {
    "hero": "content",
    "about": "about",
    "venue": "venue",
}


def page_href(target: Page, *, current: Page, locale: Locale, hash: str | None = None) -> str:
    """`pageHref` in routes.ts. The site is served from `/`, React's `BASE_URL`."""
    if target == current and hash:
        return f"#{hash}"
    path = f"/{PAGE_PATH[target]}?{LOCALE_PARAM}={locale}"
    return f"{path}#{hash}" if hash else path


@dataclass(frozen=True, slots=True)
class NavItem:
    href: str
    label: str
    # Marks the link to the page being shown.
    current: bool = False


@dataclass(frozen=True, slots=True)
class NavGroup:
    label: str
    items: tuple[NavItem, ...]
    # When set, the header shows the group as one direct link to this address
    # instead of a menu. The footer still lists every item in a column.
    href: str | None = None
    # Short labels (the edition years): the footer sets them side by side.
    compact: bool = False
    # True when one of the items is the page being shown (the menu button is
    # then highlighted, `isCurrent` in NavMenu.tsx).
    is_current: bool = field(init=False)

    def __post_init__(self) -> None:
        object.__setattr__(self, "is_current", any(item.current for item in self.items))


@dataclass(frozen=True, slots=True)
class EditionLink:
    year: int
    href: str


def header_groups(page: Page, locale: Locale) -> tuple[NavGroup, ...]:
    """The header menus. The code of conduct lives under "About", as it did on
    the 2019 site; sponsorship has its own menu, by the committee's request."""

    def t(key: str) -> str:
        return translate(locale, key)

    venue_href = page_href("home", current=page, locale=locale, hash=HOME_SECTION["venue"])
    sponsor_items = (
        NavItem(
            href=page_href("sponsor", current=page, locale=locale),
            label=t("nav.becomeSponsor"),
            current=page == "sponsor",
        ),
    )
    if EVENT.sponsor_prospectus_url:
        sponsor_items += (
            NavItem(href=EVENT.sponsor_prospectus_url, label=t("nav.sponsorProspectus")),
        )
    return (
        NavGroup(
            label=t("nav.venue"),
            href=venue_href,
            items=(
                NavItem(href=venue_href, label=t("nav.venueOverview")),
                NavItem(
                    href=page_href("hotel", current=page, locale=locale),
                    label=t("nav.hotel"),
                    current=page == "hotel",
                ),
            ),
        ),
        NavGroup(
            label=t("nav.about"),
            items=(
                NavItem(
                    href=page_href("about", current=page, locale=locale),
                    label=t("nav.overview"),
                    current=page == "about",
                ),
                NavItem(
                    href=page_href("conduct", current=page, locale=locale),
                    label=t("nav.conduct"),
                    current=page == "conduct",
                ),
            ),
        ),
        NavGroup(label=t("nav.sponsors"), items=sponsor_items),
    )


def past_editions() -> tuple[EditionLink, ...]:
    return tuple(EditionLink(year=e.year, href=e.url) for e in EVENT.past_editions)


def footer_groups(page: Page, locale: Locale) -> tuple[NavGroup, ...]:
    """The header menus plus the past editions, one column each."""
    editions = NavGroup(
        label=translate(locale, "nav.pastEditions"),
        compact=True,
        items=tuple(
            NavItem(
                href=link.href,
                label=str(link.year),
            )
            for link in past_editions()
        ),
    )
    return (*header_groups(page, locale), editions)


def layout_context(page: Page, locale: Locale) -> dict[str, object]:
    """What `landing/site_layout.html` needs to draw the shared frame."""
    return {
        "page": page,
        "home_href": page_href("home", current=page, locale=locale, hash=HOME_SECTION["hero"]),
        "header_groups": header_groups(page, locale),
        "footer_groups": footer_groups(page, locale),
        "past_editions": past_editions(),
    }
