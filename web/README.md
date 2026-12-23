# web/ — the Django site

The PyCon Latam 2027 website. Plan and decisions:
[../docs/django-migration.md](../docs/django-migration.md). The React site it
was ported from was removed at the cut-over (2026-12-22); it lives on in git
history, and the frozen snapshots of what it rendered under `golden/` are still
what the tests compare against.

Pushes to `main` that touch `web/` deploy it to the app **`pyconlat-2027`** in
the **pylatam** Fly organization, live at <https://pyconlat-2027.fly.dev/>
(`noindex` for now). The real domain moves to Fly at the cut-over. See
"Test deploy" and "Before the cut-over" in the migration doc.

## Deploy by hand

From this directory, with [flyctl](https://fly.io/docs/flyctl/) logged in:

```bash
flyctl deploy --remote-only
```

Production settings come from `fly.toml` (`[env]`) and from
`flyctl secrets` (`DJANGO_SECRET_KEY`, which production refuses to start
without). Never put a secret in `fly.toml` or in the code: the repository is
public.

## Run it

Requires [uv](https://docs.astral.sh/uv/) (it installs Python 3.14 if needed).

```bash
cd web
uv sync
uv run python manage.py runserver   # http://127.0.0.1:8000/  (?lang=en for English)
```

Pages: `/`, `/acerca/`, `/conducta/`, `/hotel/`, `/patrocinio/`.

## Verify

```bash
uv run ruff format --check . && uv run ruff check . && uv run python manage.py check && uv run python manage.py test
```

## Layout

The "Origin" column names the React file each module was ported from; those
paths are in git history (the React site was removed at the cut-over).

| Path                     | Origin (React site)          | What it holds                                       |
| ------------------------ | ------------------------------ | --------------------------------------------------- |
| `config/`                | —                              | Settings and root URLs                              |
| `core/locales.py`        | `i18n/locales.ts`, `detectLocale.ts` | Locales; `?lang=` > cookie > `Accept-Language` > `es` |
| `core/middleware.py`     | `persistLocale` (localStorage) | Sets `request.locale`, remembers `?lang=` in a cookie |
| `core/context_processors.py` | `LocaleProvider`, `Footer.tsx` | Shell context: locale, switcher options, social links |
| `core/dictionary.py`     | `i18n/dictionary.ts`           | All user-facing copy (`es` is the reference)        |
| `core/content.py`        | `content/event.ts`             | Event facts: dates, venue, airports, contact, URLs  |
| `core/navigation.py`     | `app/routes.ts`, `SiteLayout.tsx` | Pages, `page_href`, header and footer menus      |
| `core/seo.py`            | JSON-LD in `index.html`        | Structured data                                     |
| `core/templatetags/`     | `i18n/useTranslation.ts`       | `{% t "key" %}`; `{% compact %}` (no whitespace between tags, as React) |
| `core/svg/`              | `lib/svg/`                     | PRNG, `ribbon_path`, `canopy_blobs`, SVG inlining, JS number rules |
| `core/decor/`            | `components/decor/`            | Decor shapes as pure functions returning SVG markup |
| `core/assets/`           | `assets/`                      | Logo and decor SVGs, byte-identical copies          |
| `core/templatetags/decor.py` | `useId` + JSX              | `{% brand_shape %}`, `{% palm_tree %}`, …; one uid per instance |
| `landing/views.py`       | `src/*.tsx` + `*/index.html`   | One view per page, with its head                    |
| `landing/copy.py`        | key lists in the components    | Which dictionary keys each section loops over       |
| `landing/hero_scene.py`  | `features/hero/scenes.ts`      | The live hero backdrop (`poster`): numbers, files, tone |
| `landing/templates/`     | `app/`, `features/`            | `site_layout.html` and one template per page/section |
| `golden/`                | the TypeScript itself          | The frozen JSON the tests compare against (scene, CSS, dictionary, every page, the hero scene) |
| `templates/base.html`    | `index.html`                   | Document `<head>`                                   |
| `templates/shell/`       | `components/ui/`               | Header, menus, edition chip, button link, switcher, footer |
| `templates/icons/`       | `components/ui/SocialIcons.tsx` | Social icon SVGs, path data verbatim               |
| `static/css/`            | `styles/`, `*.module.css`      | `tokens.css`/`global.css` verbatim; one file per CSS Module, `prefix-*` classes |
| `static/js/disclosure.js` | `ui/useDisclosure.ts`         | Opens and closes the header menus                   |
| `static/js/hero-scene.js` | `features/hero/HeroScene.tsx` + shaders | Draws the hero's night scene in WebGL; the still shows without it |
| `static/img/venue/`      | `assets/venue/`                | Venue photos, byte-identical copies                 |
| `static/img/hero/`       | `assets/hero/poster*/`         | The live scene's files, byte-identical copies       |
| `scripts/`               | `scripts/`                     | The hero artwork generators (Pillow + numpy), run by hand |

## The golden files

`golden/*.json` is a frozen snapshot of what the React site rendered, captured
before it was removed; the generator that produced it is in git history
(commit `27c4b2b` and earlier). The tests (`core/test_scene.py`,
`core/test_pages.py`, `landing/test_hero.py`) compare the scene, every
stylesheet, the dictionary, every page and the hero scene against it.

If a change *deliberately* alters the output — new copy, new artwork, a
redesigned scene — update the JSON and the tests in the same change and say so
in the commit. The JSON is the only baseline left, so treat it with the same
care as the code.

After adding a module under `templatetags/`, restart `runserver`; it does not
pick up new tag libraries on its own.

Copy goes in `core/dictionary.py`: add the key to `ES`, then to `EN` (a test
fails if they differ). Never inline user-facing text in a template.

## Hero artwork

`scripts/hero-masks.py` and `scripts/hero-night-masks.py` build the stills,
masks and cloud layers under `static/img/hero/` from new designer artwork. Run
them from the repo root:

```bash
uv run --with pillow --with numpy python web/scripts/hero-night-masks.py \
    POSTER.png web/static/img/hero/night --flat --surf
```

Each script's docstring covers its options and what it prints. When the
artwork changes, re-run with `--debug` and look at the preview before trusting
the result; then update `landing/hero_scene.py` and `golden/hero.json` to
match.