# web/ — Django port

The PyCon Latam 2027 landing page, being ported from `../legacy-react/`.
Plan and decisions: [../docs/django-migration.md](../docs/django-migration.md).

**Test deploy only.** Pushes to `main` that touch `web/` deploy it to
<https://pyconlat-2027-test.fly.dev/> (`noindex`). The real domain moves to
Fly.io at the Phase 5 cut-over. See "Test deploy" in the migration doc.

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

Pages, at the same paths as the React site: `/`, `/acerca/`, `/conducta/`,
`/hotel/`, `/patrocinio/`.

## Verify

```bash
uv run ruff format --check . && uv run ruff check . && uv run python manage.py check && uv run python manage.py test
```

## Layout

| Path                     | Mirrors (in legacy-react/src/) | What it holds                                       |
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
| `golden/`                | the TypeScript itself          | `generate.mjs` + the JSON the tests compare against (scene, CSS, dictionary, every page); `compare.py` (visual parity) |
| `templates/base.html`    | `index.html`                   | Document `<head>`                                   |
| `templates/shell/`       | `components/ui/`               | Header, menus, edition chip, button link, switcher, footer |
| `templates/icons/`       | `components/ui/SocialIcons.tsx` | Social icon SVGs, path data verbatim               |
| `static/css/`            | `styles/`, `*.module.css`      | `tokens.css`/`global.css` verbatim; one file per CSS Module, generated, `prefix-*` classes |
| `static/js/disclosure.js` | `ui/useDisclosure.ts`         | Opens and closes the header menus                   |
| `static/js/hero-scene.js` | `features/hero/HeroScene.tsx` + shaders | Draws the hero's night scene in WebGL; the still shows without it |
| `static/img/venue/`      | `assets/venue/`                | Venue photos, byte-identical copies                 |
| `static/img/hero/`       | `assets/hero/poster*/`         | The live scene's files, byte-identical copies       |

The scene must stay identical to React's. After changing a generator or a
decor component in either site, regenerate the golden files from the repo
root (inside WSL, with nvm loaded) and run the tests:

```bash
node web/golden/generate.mjs
```

For visual parity, run `golden/compare.py` against both running sites (React
preview and a `runserver`). It diffs every size in both languages and writes
the screenshots to `--out`. Its docstring covers how to run it and what it
checks.

After adding a module under `templatetags/`, restart `runserver`; it does not
pick up new tag libraries on its own.

Copy goes in `core/dictionary.py`: add the key to `ES`, then to `EN` (a test
fails if they differ). Never inline user-facing text in a template.
