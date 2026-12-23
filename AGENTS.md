# AGENTS.md

Working agreement for humans and AI agents contributing to the **PyCon Latam
2027** website.

Read this before changing anything. `CLAUDE.md` points here — this file is the
single source of truth.

> **The migration is complete.** The site is Django only, built in `web/`, and
> runs on Fly.io. The React + Vite site it was ported from (`legacy-react/`)
> was removed at the cut-over on 2026-12-22; it lives on in git history, and
> frozen snapshots of what it rendered (`web/golden/*.json`) are still what the
> tests compare against. Plan, phases and decisions:
> [docs/django-migration.md](./docs/django-migration.md).

---

## 1. What this site is

A one-screen announcement. As of today the organising committee has confirmed
exactly two facts:

- **Where:** Punta Cana, Dominican Republic
- **When:** 26 – 29 August 2027

The landing page therefore says only what the official key art says, plus the
dates, in two languages:

| Spanish (primary)            | English                    |
| ---------------------------- | -------------------------- |
| PyCon Latam 2027             | PyCon Latam 2027           |
| Nos vemos en **Punta Cana,** | See you in **Punta Cana,** |
| República Dominicana         | Dominican Republic         |
| 26 – 29 de agosto, 2027      | August 26 – 29, 2027       |

Beyond the announcement, the site carries exactly what the committee has
supplied:

- **About** (its own page, `acerca/`, under the "About" menu): the
  committee's "About" document (December 2026): what PyCon Latam is, what
  happens there (programme, the three tracks, the children's workshop with
  Nuevo Foundation), the dates by day, who attends, who makes it possible,
  and the general contact (`pyconlatam@gmail.com`). The home page's `about`
  section shows only a teaser: one paragraph, the figures the documents state
  (2019, 4 days, 3 tracks, 2 keynotes) and a link to the page.
- **Code of conduct** (its own page, `conducta/`, under the "About" menu as on
  the 2019 site): the 2019 text, with `conducta@pylatam.org` for reports.
- **Venue** (home page, `venue`, linked straight from the header): the
  conference hotel, the Hard Rock Hotel & Casino Punta Cana, with a link to
  Google Maps for directions (a link, never an embed).
- **Hotel** (its own page, `hotel/`, as on the 2019 site): the committee's
  "Venue" document (December 2026), in its order: the experience, the
  essentials, "your hotel stay is your conference pass", the resort with
  photos it supplied, the address and nearby airports. No rates or booking
  link until they are supplied; the "rates and registration" button is left out
  of `landing/templates/landing/hotel.html` (noted there) until then.
- **Become a sponsor** (its own page, `patrocinio/`, under the "Sponsors" menu):
  the committee's shortened "Become a Sponsor" document (December 2026). The
  same menu links the sponsorship prospectus (`EVENT.sponsor_prospectus_url` in
  `web/core/content.py`), a Canva view link until the PDF arrives. The sponsor
  list is not published yet; add it only when the committee supplies it.

**Do not add other sections** (agenda, speakers, tickets, a sponsor list, CFP,
countdown) until the committee provides the content. Placeholder or invented
information about a real conference is worse than an empty page.

### Brand sources

| File                                             | What it is                                             |
| ------------------------------------------------ | ------------------------------------------------------ |
| `assets/pcw.jpeg`                                | The announcement key art the whole scene derives from  |
| `assets/LogoPythonRDPuntaCana_BrandManual_F.pdf` | Brand manual: palette, type, logo variants and misuse  |
| `assets/Logo Pycon Punta Cana.svg`               | The official mark, as delivered                        |
| `assets/LOGO_Pycon Punta Cana y elementos.ai`    | Full lockups (mark + wordmark), 4 artboards            |
| `assets/Recurso 1.zip`                           | The loose decorative elements, as delivered            |
| `web/core/assets/pycon-latam-rd-mark.svg`        | Verbatim copy of the mark the site inlines             |
| `web/core/assets/decor/*.svg`                    | The loose elements, normalised for the web             |
| `web/static/img/venue/`                          | The resort photos the committee supplied, as delivered |

`assets/` holds the untouched designer deliverables — never edit them.
`web/core/assets/` and `web/static/img/` hold the build-facing copies.

Note the official lockup reads **"PyCon Latam RD · Punta Cana"**, while the key
art reads **"PyCon Latam 2027"**. The page follows the key art, because that is
the announcement. Confirm with the committee before changing it.

---

## 2. Language policy

- The site is **bilingual: Spanish and English. Spanish is primary** — it is
  the default and the fallback for every unresolved locale.
- **All code, comments, commit messages, documentation and `.md` files are
  written in English.** Only the strings in `web/core/dictionary.py` are
  user-facing Spanish.
- Never inline user-facing text in a template or view. Add a key to the `ES`
  dictionary; `EN` must then have the same key (a test fails if they differ).
  That is the mechanism that keeps translations from drifting. Render copy with
  `{% t "key" %}`.
- Locale resolution is server-side (`core/locales.py`, `core/middleware.py`):
  `?lang=` > remembered choice (cookie) > `Accept-Language` > Spanish. URLs do
  not carry the locale; links between pages keep `?lang=` through
  `core/navigation.py`.

---

## 3. Stack

| Concern    | Choice                                                            | Why                                                              |
| ---------- | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| Language   | Python 3.14                                                        | The port target; login, attendees and speakers come here in 2027 |
| Web        | Django                                                             | Server-rendered pages; the scene appears without JavaScript      |
| Env/deps   | [uv](https://docs.astral.sh/uv/) (`web/pyproject.toml`)            | Lockfile, fast sync; no Node, no npm in the build                |
| Styling    | Plain CSS, one file per component, custom properties               | Scoped by per-component class prefix; tokens shared everywhere   |
| JavaScript | Two small vanilla files: `disclosure.js` (menus), `hero-scene.js`  | The only behaviour the site has; everything else is server-side  |
| Serving    | gunicorn + WhiteNoise                                              | One container, static files hashed                               |
| Deployment | GitHub Actions → Fly.io                                            | One always-on Machine, SQLite on a volume                        |

There is **no CSS framework and no icon/illustration library**. The logo and
every leaf, coral and dot cluster are the design team's own SVGs; only the
scenery with no supplied artwork — water, sand, jungle, palm trees, circuit
traces — is generated from the primitives in `web/core/svg/`. Keep it that way:
the page makes no third-party requests except Google Fonts.

---

## 4. Architecture

```
web/
├── config/          # Settings and root URLs
├── core/            # The site's machinery, locale-independent where possible
│   ├── assets/      # Brand files inlined by the build (the mark, the shapes)
│   ├── decor/       # Presentational SVG shapes. Pure functions, no text
│   ├── svg/         # Framework-free geometry + the JS number rules
│   ├── templatetags/# {% t %}, {% compact %}, {% brand_shape %}, …
│   └── *.py         # locales, middleware, dictionary, content, navigation, seo
├── landing/         # The one app: a view and a template per page
│   └── templates/   # site_layout.html and one template per page/section
├── golden/          # Frozen JSON snapshots the tests compare against
├── scripts/         # Hero artwork generators (Pillow + numpy, run by hand)
├── static/          # css/, js/, img/ — what the browser gets
└── templates/       # base.html (<head>), shell/ (header, footer, switcher),
                     # icons/ (social SVGs)
```

**Dependency rule — imports point inwards only:**

- `web/core/svg/` is pure Python: it takes numbers and returns path strings.
  It imports nothing from Django and touches no templates, so it is the easiest
  layer to reason about and the first place to look when a shape is wrong.
- `web/core/decor/` never imports from `landing/`. They are pure functions
  that return the markup the site renders, and let the caller place them
  through `class_name`.
- `landing/` owns composition and layout. Its templates are the only layer
  allowed to position decorations, and `hero_decor.html` is where the scene's
  paint order lives.
- Adding a section means adding a view, a template under `landing/templates/`
  and its dictionary keys — never editing the hero templates to smuggle new
  content in.

### Official artwork first

**Before drawing anything, check whether the design team already supplied it.**
The catalogue lives in `web/core/decor/shapes.py`:

| Name              | What it is                                    |
| ----------------- | --------------------------------------------- |
| `leaf-frond-01`   | Upright palm frond (also the palm-tree crown) |
| `leaf-frond-02`   | Horizontal frond                              |
| `leaf-frond-trio` | Three fronds as one composition               |
| `coral-staghorn`  | Fat branching coral                           |
| `coral-fan`       | Fine sea fan                                  |
| `coral-branch`    | Small branching coral                         |
| `sea-rock`        | Offshore rock                                 |
| `dot-cluster`     | Five brand-coloured dots                      |

Render one with `{% brand_shape "coral-fan" color="var(--c-aqua-500)" %}` (the
tags in `core/templatetags/decor.py` also cover the palm tree, the sand cove,
the circuit traces and the mark itself).

Single-colour files were rewritten to `fill="currentColor"`, so CSS `color`
tints them; multi-colour files keep the brand colours they shipped with. Each
instance gets its own uid (`core/templatetags/decor.py`), which is what lets
the same shape appear more than once without its clip paths fighting.

To add artwork: drop the normalised file in `web/core/assets/decor/` and
register it in `shapes.py`. Never redraw one of these by hand.

### The beach, and why it looks right

`SandCove` mixes two geometries on purpose, and confusing them is what makes a
beach look wrong:

- **The waterline** (`EDGE`) is local and diagonal. Only the foam follows it.
- **The far shore** — golden sand, jungle, pale hill — runs **horizontally**.
  It is the distance, so it follows the horizon, not the local waterline.

Everything is clipped to the sand region, so no dune and no crown can end up
floating on the water. The palms are drawn on top, planted so their trunks
disappear into the canopy.

### The geometry primitives

For the scenery with no supplied artwork:

| Primitive           | Produces                        | Used by                                             |
| ------------------- | ------------------------------- | --------------------------------------------------- |
| `ribbon_path(spine)`| A tapered, variable-width band  | `SeaRock` currents, `PalmTree` trunk + crown blades |
| `canopy_blobs(opts)`| Overlapping crowns along a line | The jungle inside `SandCove`                        |

Anything random is seeded (`create_random`) so the artwork renders identically
on every machine and every request. **Never use Python's `random` in a shape**
— it would reshuffle the scene, and it could never match the sequences the
golden snapshots record.

**Every number written into SVG goes through `web/core/svg/numbers.py`**
(`js_str`, `js_fixed2`, `js_round`, `js_hypot`). Python and JavaScript round
and print numbers differently (`3` vs `3.0`, banker's rounding, `toFixed`
ties); these helpers port the JavaScript rules exactly. Never use `str()` or
f-strings for SVG coordinates.

### The hero's painted backdrop

The live hero scene is `poster`, a flat screen-print night: still files under
`web/static/img/hero/`, numbers in `landing/hero_scene.py`, motion in
`static/js/hero-scene.js` (WebGL). The still is the scene — reduced motion, no
WebGL, no JavaScript and the first paint all show it. The generators that build
the still and its masks from new designer artwork are in `web/scripts/`
(`hero-masks.py`, `hero-night-masks.py`); run them with
`uv run --with pillow --with numpy`.

### The brand mark

`brand_mark` inlines `web/core/assets/pycon-latam-rd-mark.svg` verbatim. It is
deliberately not redrawn, re-coloured or tokenised — to update the logo,
replace that file.

---

## 5. Design system

`web/static/css/tokens.css` is the single source of truth for colour, type,
space and motion.

The five brand colours are taken **verbatim from the official mark** and every
ramp is built around them, so nothing on the page can drift away from the logo:

| Token              | Value     | Role               |
| ------------------ | --------- | ------------------ |
| `--c-brand-blue`   | `#31add0` | Ocean, script type |
| `--c-brand-yellow` | `#fec822` | Sun, sand          |
| `--c-brand-teal`   | `#48bab7` | Palms, reef        |
| `--c-brand-coral`  | `#ea5363` | Headline, coral    |
| `--c-brand-orange` | `#ee8827` | Accent fronds      |

**Components must never hardcode a colour, radius, duration or font.** Read a
token. Raw ramp values are `--c-*`; components consume semantic roles
(`--color-accent`, `--color-brand`, …) so the ramp can be retuned in one place.

Typography:

**The brand manual sets titles in Freehand 521 BT**, a script face. The
organisers decided against it, so the headline roles use **Kodchasan** (Google
Fonts, Regular 400), matched against their reference lettering.

- `--font-script` (Kodchasan) — "PyCon Latam 2027", "República Dominicana",
  the dates line (one step smaller via `--script-size`) and the section titles
- `--font-display` (Kodchasan) — "Punta Cana"
- `--font-ui` (Outfit) — everything else

Sizes are fluid `clamp()` expressions that blend `vw` **and** `vh`, because the
page must fill a 1080p desktop and a portrait tablet equally well. Never add a
fixed `px` font size.

---

## 6. Non-negotiables

- **Decoration never touches the type.** The copy column is centred and at most
  `--content-max` wide; no decorative piece may drift into the band it occupies.
  The text paints on top, so this is about legibility, not z-order.
- **Less is more.** The scene is a frame for four lines of type, not an
  illustration contest. If an element does not read at a glance, cut it.
- **Every decor item sets its own `width`** in `web/static/css/hero-decor.css`.
  The fallback in the base rule is a safety net that keeps a forgotten one
  small instead of stretching it across the page — it is not a size.
- **Responsive everywhere.** The page is verified at 320, 390, 768, 1280, 1440,
  1920 and 2560 wide, plus landscape phones. There must be **zero horizontal
  overflow** at any width, and no dead band between the headline and the surf.
- **Accessible.** The headline is a single `<h1>` with a visually-hidden full
  sentence; the decorative line breaks are `aria-hidden`. Decoration is inert.
  Keep the skip link (it targets `#content`, the hero `<section>`), the visible
  focus ring, and `prefers-reduced-motion` support. The menus work without
  JavaScript (the footer lists every link).
- **Server-rendered.** The page must render fully without JavaScript; the two
  JS files add menus and the hero's motion, never content. No runtime data
  fetching, no analytics, no third-party scripts. Google Fonts is the only
  external request.
- **Deterministic artwork.** Seeded randomness only, so a redeploy never
  silently reshuffles the reef.
- **The golden tests are the guardrails.** `core.test_scene`, `core.test_pages`
  and `landing.test_hero` compare the scene, every stylesheet, the dictionary
  and every page against the frozen snapshots in `web/golden/*.json` — what the
  React site rendered before it was removed. If a change *deliberately* alters
  the output, update the golden JSON and the tests in the same change and say
  so in the commit; the generator that produced the snapshots is gone (it is in
  git history, commit `27c4b2b` and earlier).
- **Static paths, live language.** Pages are real routes at the same paths the
  React site used (`/`, `/acerca/`, `/conducta/`, `/hotel/`, `/patrocinio/`);
  the language is a `?lang=` query parameter plus a cookie, not a path segment.
  Links between pages go through `core/navigation.py` so they keep the language.
- **Mobile first.** New CSS starts from the phone layout and grows with
  `min-width` queries.
- **CSS files mirror components.** One file per component in `web/static/css/`,
  classes prefixed per component (`hero-decor-*`), ported from the React CSS
  Modules. `tokens.css` and `global.css` are the only shared files.

---

## 7. Commands

```bash
cd web
uv sync                                # install (uv installs Python 3.14 if needed)
uv run python manage.py runserver      # local dev server, http://127.0.0.1:8000/
uv run ruff format --check .           # formatting
uv run ruff check .                    # lint
uv run python manage.py check          # Django system check
uv run python manage.py test           # the golden tests + Django's checks
```

Before opening a PR, all four `uv run` checks must pass — CI runs exactly
those. After adding a module under `templatetags/`, restart `runserver`; its
autoreloader does not register new tag libraries.

---

## 8. Deployment

The site runs on **Fly.io**: one always-on Machine (`shared-cpu-1x`, 512 MB,
`iad`), gunicorn, WhiteNoise, SQLite on a volume once there is a database
(decided 2026-11-14; see the migration doc's decision log).

`.github/workflows/fly-deploy.yml` runs the Django checks and deploys `web/`
on every push to `main` that touches `web/**`, to the Fly app named in
`web/fly.toml` — **`pyconlat-2027`** in the **pylatam** organization, live at
<https://pyconlat-2027.fly.dev/>. The workflow never runs on
`pull_request`, so fork code never sees the token. `.github/workflows/ci.yml`
runs the same checks on every PR and push. The GitHub Pages workflow was
removed at the cut-over: the React site can no longer be deployed.

The repository is public, so secrets live only in `flyctl secrets`
(`DJANGO_SECRET_KEY`, without which production refuses to start) and in the
`FLY_API_TOKEN` Actions secret (a deploy token scoped to that app; if it was
created for the old test app, recreate it with `flyctl tokens create deploy
-a pyconlat-2027 -o pylatam`). Fly rejects app names containing "latam"
(abuse filter), hence `pyconlat`. Previews are shared from a local `runserver`
through ngrok — there is no staging environment.

`2027.pylatam.org` still serves the last React build from GitHub Pages
(checked 2026-12-23). Remaining cut-over steps (details in
[docs/pending.md](./docs/pending.md)):

- Serve `/favicon.svg`, `/apple-touch-icon.png` and `/og-image.jpg` from the
  site root; they return 404 on Fly today.
- Add `2027.pylatam.org` to `DJANGO_ALLOWED_HOSTS` in `fly.toml`.
- `DJANGO_NOINDEX = "1"` is still set in `fly.toml`; take it off when the
  domain moves.
- `fly certs add` plus a DNS record for `2027.pylatam.org`.
- The volume and backups once there is a database.
- Raise `DJANGO_HSTS_SECONDS`.

See `docs/django-migration.md` ("Before the cut-over").

---

## 9. Dates

The dates were announced and are live: `EVENT.dates` in `web/core/content.py`,
the `Event` JSON-LD in `web/core/seo.py`, and the `hero.dates` dictionary line.
If they ever change, update all of those plus the `hero.dates`, `hero.aria` and
`meta.*` dictionary keys, in both `ES` and `EN`.