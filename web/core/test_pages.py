"""Every page against the React site's own render of it.

`web/golden/pages.json` holds what React renders into `#root` for each page and
language (a frozen snapshot; a Node script rendered the real components with
`react-dom/server` before the cut-over removed the React site).
Each Django page must give the same DOM: the same elements in the same order,
the same attributes and the same text, whitespace included. Both sides are
parsed, so attribute order and quoting do not matter. Only these differ, and
are normalised before comparing:

- ids React's `useId` generates (numbered by first appearance on both sides);
- image URLs (Vite's `/src/assets/…` against Django's `/static/img/…`), which
  are compared by file name;
- the language switcher, whose options are buttons in React and plain links
  here (`templates/shell/language_switcher.html`);
- `data-disclosure`, the hook static/js/disclosure.js finds the menus by;
- the hero scene's `<picture>` and portrait `<source>`, and its `data-scene`:
  React picks the portrait variant in the browser before rendering, which a
  server cannot, so Django lets `<picture>` choose and hands the numbers to
  static/js/hero-scene.js (`landing/hero_scene.html`). The golden is React's
  landscape render;
- the `<link rel="preload" as="image">` React 19's *server* renderer hoists in
  front of the tree for an eager image. The React site renders in the browser,
  where no such link is made, so it is not part of the page being ported.
"""

import difflib
import hashlib
import re
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath

from django.conf import settings
from django.contrib.staticfiles import finders
from django.test import SimpleTestCase

from core.dictionary import DICTIONARIES
from core.test_scene import REACT_UID, IdIntegrityMixin, golden

PAGES = {
    "home": "/",
    "about": "/acerca/",
    "conduct": "/conducta/",
    "hotel": "/hotel/",
    "sponsor": "/patrocinio/",
}

DJANGO_UID = re.compile(r"\b(?:menu-|editions-)?svg\d+\b")
"""`core.templatetags.decor` uids: `svg1` in the artwork, `menu-svg5` on menus."""

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "wbr"}

PICTURE = {"picture", "source"}
"""The hero's variant chooser; React renders the chosen `<img>` alone."""

Token = tuple[str, ...]


def number_uids(markup: str, uid: re.Pattern[str]) -> str:
    order: dict[str, int] = {}
    return uid.sub(lambda m: f"UID{order.setdefault(m.group(), len(order))}", markup)


class _Tokens(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tokens: list[Token] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in PICTURE:
            return
        values = {name: value or "" for name, value in attrs}
        values.pop("data-scene", None)
        if tag == "img" and "src" in values:
            values["src"] = PurePosixPath(values["src"]).name
        values.pop("data-disclosure", None)
        if tag == "a" and "language-switcher-option" in values.get("class", "").split():
            # A Django link option → the button React renders.
            tag = "button"
            values.pop("href")
            values.pop("hreflang")
            values["type"] = "button"
            values["aria-pressed"] = "true" if values.pop("aria-current", None) else "false"
        rendered = " ".join(f'{name}="{value}"' for name, value in sorted(values.items()))
        self.tokens.append(("start", tag, rendered))
        self._open.append(tag)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag: str) -> None:
        if tag in VOID or tag in PICTURE:
            return
        if self._open and self._open[-1] == "button" and tag == "a":
            tag = "button"  # The converted switcher option.
        if self._open:
            self._open.pop()
        self.tokens.append(("end", tag))

    def handle_data(self, data: str) -> None:
        self.tokens.append(("text", data))

    def reset(self) -> None:
        super().reset()
        self._open: list[str] = []


_SSR_PRELOAD = re.compile(r'^(?:<link rel="preload" as="image" href="[^"]+"[^>]*/>)+')


def tokens(markup: str, uid: re.Pattern[str]) -> list[Token]:
    parser = _Tokens()
    parser.feed(number_uids(_SSR_PRELOAD.sub("", markup), uid))
    parser.close()
    # Adjacent text tokens are one text node.
    merged: list[Token] = []
    for token in parser.tokens:
        if token[0] == "text" and merged and merged[-1][0] == "text":
            merged[-1] = ("text", merged[-1][1] + token[1])
        else:
            merged.append(token)
    return merged


def root_markup(html: str) -> str:
    match = re.search(r'<div id="root">(.*)</div>\s*</body>', html, re.S)
    assert match is not None, "no #root"
    return match.group(1)


class PageParityTests(IdIntegrityMixin, SimpleTestCase):
    def page(self, page: str, lang: str) -> str:
        response = self.client.get(PAGES[page], {"lang": lang})
        self.assertEqual(response.status_code, 200)
        return response.content.decode()

    def test_every_page_renders_what_react_renders(self) -> None:
        for page in PAGES:
            for lang in ("es", "en"):
                with self.subTest(page=page, lang=lang):
                    django = tokens(root_markup(self.page(page, lang)), DJANGO_UID)
                    react = tokens(golden("pages")[f"{page}/{lang}"], REACT_UID)
                    if django != react:
                        diff = difflib.unified_diff(
                            [repr(t) for t in react],
                            [repr(t) for t in django],
                            "react",
                            "django",
                            n=3,
                            lineterm="",
                        )
                        self.fail("\n".join(list(diff)[:80]))

    def test_ids_are_unique_and_resolve(self) -> None:
        for page in PAGES:
            for lang in ("es", "en"):
                with self.subTest(page=page, lang=lang):
                    html = self.page(page, lang)
                    self.assert_ids_resolve(html)
                    for target in re.findall(r'aria-(?:controls|labelledby)="([^"]+)"', html):
                        self.assertIn(f'id="{target}"', html)

    def test_every_image_exists(self) -> None:
        for page in PAGES:
            html = self.page(page, "es")
            for src in re.findall(r'<img [^>]*src="([^"]+)"', html):
                with self.subTest(page=page, src=src):
                    self.assertTrue(src.startswith(settings.STATIC_URL))
                    self.assertIsNotNone(finders.find(src.removeprefix(settings.STATIC_URL)))


class PhotoTests(SimpleTestCase):
    def test_photos_are_verbatim_copies(self) -> None:
        """The venue photos match React's `src/assets/venue/` byte for byte."""
        folder = Path(settings.BASE_DIR) / "static" / "img" / "venue"
        expected = golden("photos")
        self.assertEqual(sorted(p.name for p in folder.glob("*.jpg")), sorted(expected))
        for name, digest in expected.items():
            with self.subTest(photo=name):
                data = (folder / name).read_bytes()
                self.assertEqual(hashlib.sha256(data).hexdigest(), digest)


class PageHeadTests(SimpleTestCase):
    """Each page's head, as its React entry (`<page>/index.html`) sets it."""

    def test_canonical_and_alternates_point_at_the_page(self) -> None:
        for page, path in PAGES.items():
            with self.subTest(page=page):
                html = self.client.get(path).content.decode()
                url = f"https://2027.pylatam.org{path}"
                self.assertIn(f'<link rel="canonical" href="{url}" />', html)
                self.assertIn(f'<meta property="og:url" content="{url}" />', html)
                for code in ("es", "en"):
                    self.assertIn(f'hreflang="{code}" href="{url}?lang={code}"', html)
                self.assertIn(f'hreflang="x-default" href="{url}"', html)

    def test_title_and_description_follow_the_language(self) -> None:
        cases = {
            "about": ("Acerca de — PyCon Latam 2027", "About — PyCon Latam 2027"),
            "conduct": (
                "Código de conducta — PyCon Latam 2027",
                "Code of conduct — PyCon Latam 2027",
            ),
            "hotel": ("Hotel — PyCon Latam 2027", "Hotel — PyCon Latam 2027"),
            "sponsor": (
                "Conviértete en patrocinador — PyCon Latam 2027",
                "Become a Sponsor — PyCon Latam 2027",
            ),
        }
        for page, titles in cases.items():
            for lang, title in zip(("es", "en"), titles, strict=True):
                with self.subTest(page=page, lang=lang):
                    html = self.client.get(PAGES[page], {"lang": lang}).content.decode()
                    self.assertIn(f"<title>{title}</title>", html)
                    self.assertIn(f'<meta property="og:title" content="{title}" />', html)

    def test_only_the_home_page_carries_structured_data(self) -> None:
        for page, path in PAGES.items():
            with self.subTest(page=page):
                html = self.client.get(path).content.decode()
                self.assertEqual("application/ld+json" in html, page == "home")

    def test_trailing_slash_is_added(self) -> None:
        response = self.client.get("/hotel")
        self.assertEqual(response.status_code, 301)
        self.assertEqual(response["Location"], "/hotel/")


class DictionaryParityTests(SimpleTestCase):
    # Head text React keeps as literals in each `index.html`.
    DJANGO_ONLY = {"meta.ogDescription", "meta.eventDescription", "meta.conduct.ogDescription"}

    def test_every_react_message_is_ported_verbatim(self) -> None:
        for locale, react in golden("dictionary").items():
            ported = DICTIONARIES[locale]
            with self.subTest(locale=locale):
                self.assertEqual(set(ported) - set(react), self.DJANGO_ONLY)
                for key, value in react.items():
                    self.assertEqual(ported.get(key), value, key)
