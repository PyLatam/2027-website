"""The site's pages. Ports of the React entries: `index.html` + `src/main.tsx`
(home), `acerca/`, `conducta/`, `hotel/` and `patrocinio/`.

`core.middleware.LocaleMiddleware` resolved the locale; the shell context
(`locale`, `lang_tag`, `event`, language switcher, social links) comes from
`core.context_processors.site`. Each view adds its page's head and the shared
frame (`core.navigation.layout_context`).
"""

from dataclasses import dataclass

from django.http import HttpRequest, HttpResponse
from django.shortcuts import render

from core.content import EVENT
from core.locales import LOCALES, OG_LOCALES, Locale
from core.navigation import PAGE_PATH, Page, layout_context, page_href
from core.seo import event_json_ld
from landing.copy import COPY
from landing.hero_scene import scene_context


@dataclass(frozen=True, slots=True)
class PageHead:
    """What each React entry's `index.html` (and `LocaleProvider`) sets."""

    title_key: str
    description_key: str
    # Open Graph text, where it differs from the description.
    og_description_key: str | None = None


HEADS: dict[Page, PageHead] = {
    "home": PageHead("meta.title", "meta.description", "meta.ogDescription"),
    "about": PageHead("meta.about.title", "meta.about.description"),
    "conduct": PageHead(
        "meta.conduct.title", "meta.conduct.description", "meta.conduct.ogDescription"
    ),
    "hotel": PageHead("meta.hotel.title", "meta.hotel.description"),
    "sponsor": PageHead("meta.sponsor.title", "meta.sponsor.description"),
}


def _render(request: HttpRequest, page: Page, template: str, **extra: object) -> HttpResponse:
    locale: Locale = request.locale  # type: ignore[attr-defined]
    head = HEADS[page]
    context = {
        **layout_context(page, locale),
        **COPY,
        "title_key": head.title_key,
        "description_key": head.description_key,
        "og_description_key": head.og_description_key or head.description_key,
        "page_url": f"{EVENT.canonical_url}{PAGE_PATH[page]}",
        "og_locale": OG_LOCALES[locale],
        "og_locale_alternates": [OG_LOCALES[other] for other in LOCALES if other != locale],
        # Structured data describes the event, so only the home page carries it.
        "json_ld": event_json_ld(locale) if page == "home" else None,
        # Pages the sections link to (the app shell owns the routes in React).
        "hotel_href": page_href("hotel", current=page, locale=locale),
        "about_href": page_href("about", current=page, locale=locale),
        "conduct_href": page_href("conduct", current=page, locale=locale),
        "sponsor_href": page_href("sponsor", current=page, locale=locale),
        # The hotel's own site and gallery, in the visitor's language.
        "website_url": EVENT.venue.website_url[locale],
        "gallery_url": EVENT.venue.gallery_url[locale],
        **extra,
    }
    return render(request, template, context)


def index(request: HttpRequest) -> HttpResponse:
    return _render(request, "home", "landing/index.html", **scene_context())


def about(request: HttpRequest) -> HttpResponse:
    return _render(request, "about", "landing/about.html")


def conduct(request: HttpRequest) -> HttpResponse:
    return _render(request, "conduct", "landing/conduct.html")


def hotel(request: HttpRequest) -> HttpResponse:
    return _render(request, "hotel", "landing/hotel.html")


def sponsor(request: HttpRequest) -> HttpResponse:
    return _render(request, "sponsor", "landing/sponsor.html")
