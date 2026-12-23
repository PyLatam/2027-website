# Django migration

Plan and decision log for porting the landing page from React + Vite to
Django, keeping the page visually identical.

## Layout

```
2027-website/
├── web/            # The Django site. The only site.
├── assets/         # Untouched designer deliverables.
└── docs/           # This file.
```

The React site (`legacy-react/`) was the reference the port was compared
against. It was removed at the cut-over on 2026-12-22; it lives on in git
history, and the frozen snapshots of what it rendered (`web/golden/*.json`)
are what the tests compare against.

## Phases

| #   | Phase                | Done when                                                                                          |
| --- | -------------------- | -------------------------------------------------------------------------------------------------- |
| 0   | Move the React site  | Site lives in `legacy-react/`; CI and deploy run from there; build unchanged                       |
| 1   | Django skeleton      | `web/` runs locally; `landing` view; `<head>` (meta, OG, hreflang, JSON-LD) and dictionary ported  |
| 2   | Language and shell   | Remembered choice + `Accept-Language`; language switcher, footer, social icons; skip link works    |
| 3   | Scene                | Hero type, `BrandMark`/`BrandShape`, and `src/lib/svg/` ported with the same PRNG; SVG identical except generated ids |
| 4   | Visual parity        | Pixel diff at 320, 390, 768, 1024, 1280, 1366, 1440, 1920, 2560 + landscape phones, `es`/`en`; zero horizontal overflow; same surf gap |
| 5   | Cut-over and cleanup | Hosting chosen, CI/deploy switched, AGENTS.md/CLAUDE.md rewritten, `legacy-react/` removed         |

### Rules while both sites exist

- `legacy-react/` is the **frozen reference**. Change it only to fix
  production, and mirror the same fix in `web/`.
- `web/static/css/tokens.css` and `global.css` are verbatim copies. Edit
  tokens in both places until the cut-over, or parity diffs become meaningless.
- Message keys in `web/core/dictionary.py` match `dictionary.ts` one to one,
  except for keys only Django needs (listed under Progress).

### Progress

- **Phase 0 — done.** React site in `legacy-react/`; its CI checks pass from there.
- **Phase 1 — done.** `web/` runs locally (see `web/README.md`). The `<head>`
  is ported and now localised server-side (title, description, OG, JSON-LD
  follow `?lang=`). The dictionary was ported early because the head needs it;
  two keys were added (`meta.ogDescription`, `meta.eventDescription`) for copy
  the React site had hardcoded in Spanish only. The body is a placeholder.
- **Phase 2 — done.** Language and shell.
  - Locale is resolved server-side in `detectLocale.ts` order: `?lang=` >
    remembered choice > `Accept-Language` (q-values honoured, base subtag
    matched) > Spanish. `core.middleware.LocaleMiddleware` sets
    `request.locale`, stores a valid `?lang=` in the `pyconlatam.locale`
    cookie (same name as the React `localStorage` key; one year, `HttpOnly`,
    `SameSite=Lax`) and adds `Vary: Cookie, Accept-Language`.
  - Shell context (locale, switcher options, social links) comes from
    `core.context_processors.site`; the partials are
    `templates/shell/{language_switcher,footer}.html`.
  - The language switcher is plain `?lang=` links, no JavaScript. The current
    language carries `aria-current="true"` instead of `aria-pressed`, which is
    only valid on buttons. CSS: `language-switcher.css`, plus
    `text-decoration: none` because the options are now links.
  - The footer and social icons are ported in `footer.css`. The icon SVGs in
    `templates/icons/` have the same path data as `SocialIcons.tsx`, checked
    by script. URLs come from `core.content`.
  - The skip link targets `#content`, as in React. The id sat on `<main>`
    until Phase 3 moved it to the hero `<section>`.
  - Django-only key: `footer.social` ("Redes sociales" / "Social media") for
    the social list's `aria-label`, which React hardcodes in English.
  - Verified with Playwright at 390, 768, 1440 and 1920 wide, in both
    languages: switcher and footer bounding boxes are identical to React, with
    zero horizontal overflow.
  - **Hosting note:** the cookie and `Accept-Language` steps need a server. A
    static export would serve the default (Spanish) unless the visitor uses
    `?lang=`. Factor this into the pending hosting decision.
- **Phase 3 — done.** Scene: hero type, every decor component and the SVG
  generators, as a full Python port. The page now renders the whole scene
  server-side, without JavaScript.
  - `core/svg/` ports `src/lib/svg/`: `prng.py` (Mulberry32), `ribbon.py`,
    `canopy.py`, `markup.py`, plus `numbers.py`, the single place JS number
    rules live: `js_str` (`String(n)`), `js_fixed2`
    (`Number(n.toFixed(2)).toString()`), `js_round` (`Math.round`) and
    `js_hypot` (V8's `Math.hypot`).
  - `core/decor/` ports `components/decor/` as pure functions that return
    the markup `react-dom/server` produces (same attribute order, closing
    tags, `data-*="true"`). `core/assets/` holds byte-identical copies of
    `src/assets/` (logo and the eight catalogue shapes). The tags in
    `core/templatetags/decor.py` hand each instance a uid (`svg1`, `svg2`, …)
    that plays `useId`'s role; it restarts on every render, so the page is
    stable across requests.
  - The hero is `landing/templates/landing/hero.html` and `hero_decor.html`.
    `id="content"` moved from `<main>` to the hero `<section>`.
    `hero.css`/`hero-decor.css` follow the prefix rule: `.hero` and `.layer`
    become `.hero` and `.hero-decor`, every other class and keyframe becomes
    `hero-*`/`hero-decor-*`.
  - No new dictionary keys: the hero uses the existing `hero.*` and
    `logo.alt`. The hardcoded durations in the CSS (`9s`, `13s`, `900ms`) and
    the hero's `drop-shadow` colour come verbatim from the React modules.
  - Python takes only `class_name` (and `color` on `brand_shape`), not
    React's `style` prop: nothing in the scene passes one.
  - **Golden files.** `web/golden/generate.mjs` loads the real TS/TSX through
    Vite's SSR loader and writes `web/golden/*.json`: JS number formatting
    (856 values, incl. `toFixed` ties and `-0`), 807 `Math.hypot` results,
    PRNG sequences for 14 seeds (negative, fractional, ≥ 2³²), 54
    `ribbonPath` spines (every spine in the scene, edge cases, 40 random),
    6 `canopyBlobs` calls, 35 rendered components (every catalogue shape,
    every prop the scene uses, the full `HeroDecor` and `Hero` in both
    languages), asset hashes, and the hero CSS Modules compiled with the
    Django class names. Regenerate with `node web/golden/generate.mjs` (from
    the repo root, in WSL, nvm loaded). It only reads `legacy-react/`.
  - **Tests** (`core/test_scene.py`): everything above compared exactly;
    component markup byte for byte with uids normalised; `Hero`/`HeroDecor`
    after also dropping whitespace between tags (template indentation); every
    id on the page unique and every `url(#…)`/`href="#…"` resolving; each
    instance getting its own ids; the ported CSS equal to the compiled modules
    once comments and whitespace are dropped; every decor item with its own
    `width`.
  - **Finding:** V8's `Math.hypot` differs from Python's `math.hypot` in the
    last bit for about a third of inputs. It changes no rounded digit in the
    current scene, but `js_hypot` ports V8's algorithm and is tested bit for
    bit, so a future spine cannot drift.
  - Verified with Playwright against the React preview at 390×844, 768×1024,
    1440×900, 1920×1080, 320×568, 1280×800, 2560×1440 and 844×390, with
    animations frozen: the hero, emblem, each headline line and every decor
    piece have identical bounding boxes; zero horizontal overflow; the gap
    from the dates line to the top of the surf is identical (the surf starts
    above the dates line at every size except 320×568 and 2560×1440, where
    the gap is 34 and 39 px, equal on both sites). Pixel diff ≤ 0.06%, all in
    the footer copyright line (antialiasing) and one palm pixel.
  - **Dev note:** after adding a module under `templatetags/`, restart
    `runserver`; its autoreloader does not register new tag libraries.

  Porting pitfalls, kept for reference (all handled and tested):
  - `Math.round` rounds halves towards +∞; Python's `round` rounds half to
    even. Port the JS rule.
  - `Number(n.toFixed(2)).toString()` (`ribbon.ts`) rounds exact ties up
    (`0.125` → `0.13`; Python's `f"{0.125:.2f}"` gives `0.12`) and turns
    `-0.00` into `0`. Needs a dedicated helper.
  - JS prints `3` where Python prints `3.0`. Every number written into SVG
    goes through one JS-compatible formatter.
  - Mulberry32 (`random.ts`) relies on 32-bit `>>>` and `Math.imul`; mask
    with `0xFFFFFFFF` and emulate `imul`.
  - `Math.hypot` / `Math.cos` may differ from Python by one ulp; the golden
    tests below catch any case where that changes a rounded digit.
  - **Verification:** a Node script generates golden JSON from the real
    TypeScript generators (PRNG sequences, `ribbonPath`, `canopyBlobs`, each
    decor component's markup). The JSON is committed under `web/`, so the
    Python tests need no Node and outlive `legacy-react/`.
  - **"Identical" excludes generated ids.** `useId` ids depend on React's
    internals and are not reproduced. Tests compare markup with ids
    normalised, and separately check that every id is unique and every
    `url(#…)`/`href="#…"` reference resolves.
- **Phase 4 — done.** Visual parity: the two sites render pixel-identical
  screenshots at every size checked, in both languages.
  - `web/golden/compare.py` is the versioned check. It drives Playwright at
    both running sites (React preview and a Django `runserver`; it starts
    neither). For each size and language it measures horizontal overflow, the
    boxes of the hero, inner column, emblem, `<h1>` and each line, every decor
    piece, the switcher and the footer, the visible text of the headline,
    switcher and footer, and the gap from the bottom of the dates line to the
    top of the visible surf bands. Then it diffs the full-page screenshots
    pixel by pixel inside Chromium (no Pillow), attributing every differing
    pixel to the smallest measured box that contains it. It writes React,
    Django, diff and side-by-side PNGs plus `report.json`, and exits 1 on any
    failed check. Run and options: the module docstring.
  - Sizes: 320×568, 375×667, 390×844, 667×375, 768×1024, 844×390, 1024×768,
    1280×800, 1366×768, 1440×900, 1920×1080, 2560×1440, each in `es` and
    `en` (24 cases).
  - **Result:** 24/24 identical: zero differing pixels, zero horizontal
    overflow, every box within 0.5 px (in practice exact), same text, same
    surf gap on both sites.
  - **Fixed in `web/`:** the language switcher had whitespace text nodes
    between its links (`textContent` "ES EN" vs React's "ESEN"). It had no
    visual effect in a flex row, but it was a DOM difference. Now wrapped in
    `{% spaceless %}`.
  - **The Phase 3 copyright diff is antialiasing, not markup or CSS.** The
    serialised HTML, computed styles and `lang` match exactly. React renders
    `© {year} {name}. {rights}` as six text nodes; the template gives one.
    Chromium rounds each node's advance on its own, so glyphs move by
    0.015–0.03 px and roughly 35–340 antialiased pixels change. Splitting
    Django's text into the same six nodes gives a byte-identical screenshot.
    The script merges adjacent text nodes (`Node.normalize()`) on both pages
    before the screenshot; `--keep-text-nodes` shows the raw difference.
  - **The Phase 3 palm pixels were rasteriser noise.** The palms and the sand
    (`will-change: transform`) rasterised differently from one load to the
    next, even with the page diffed against itself. Chromium now runs with
    `--disable-partial-raster` and the animation clock stopped through CDP
    before navigation. With that, repeated loads are identical, so the pixel
    threshold is zero.
  - Surf gap per size (both sites; negative = surf starts above the dates
    line). This metric is the top of the visible wave bands' geometry, which
    is stricter than Phase 3's: 320×568 +74.7, 375×667 +63.6, 390×844 +26.6,
    667×375 −13.8, 768×1024 −10.9, 844×390 +26.9, 1024×768 +69.1,
    1280×800 −8.4, 1366×768 −21.7, 1440×900 −5.8, 1920×1080 −9.6,
    2560×1440 +59.7. The positive gaps belong to the React layout and the
    port reproduces them. Closing them would be a design change for both
    sites, not a parity fix.
  - **Dev note:** in this WSL setup Playwright is only in uv's offline cache
    for a non-3.14 Python, so run the script from outside `web/` (where
    `.python-version` pins 3.14) with
    `uv run --offline --no-project --with playwright==1.65.1 python -I …/compare.py --chromium …`.
    Start `vite preview` with `setsid`, or it dies with the shell.
- **Phase 4b — done (2026-12-21).** Catch-up with the React site. After
  Phase 4, React grew into a multi-page site (PRs #3–#7), and all of it is now
  ported: the sticky header with its menus and edition chip, the new footer,
  the home page's venue and "about" sections, and the `acerca/`, `conducta/`,
  `hotel/` and `patrocinio/` pages, at the same paths.
  - **Markup parity is now a test.** `generate.mjs` renders every page's
    whole tree with `react-dom/server` in both languages (`pages.json`), and
    `core.test_pages` compares each Django page against it, parsed: same
    elements, attributes and text, whitespace included. Only `useId` ids,
    image URLs (compared by file name), the switcher's buttons vs links and
    React 19's SSR-only image preload hint are normalised.
  - **Every stylesheet is generated.** All 16 CSS Modules are compiled with
    the Django class names (`css.json`), and each `web/static/css/` file must
    match its module, so the CSS cannot drift. The one allowed change is the
    switcher's (`aria-current`, `text-decoration: none`).
  - **The dictionary is checked key by key** against `dictionary.json`. The
    Django-only keys are `meta.ogDescription`, `meta.eventDescription` and
    `meta.conduct.ogDescription` (React keeps that head text as literals in
    each `index.html`). `footer.social` is gone: React now has `social.label`.
  - `{% compact %}` (`core/templatetags/markup.py`) drops template indentation
    between tags, as React renders none, but leaves `<svg>` artwork verbatim.
  - The menus open and close with `static/js/disclosure.js`, a port of
    `useDisclosure` (Escape returns focus, a press outside closes). It is
    the site's only JavaScript (until Phase 4c's hero scene); without it,
    the footer lists every link.
  - Classes React names but never defines (`styles.column`, `styles.block`,
    `styles.locationMain`, `styles.sponsorLink`) render no class in React, so
    the templates leave them out too.
  - `LarimarVeins` is ported (`core/decor/larimar_veins.py`), byte-identical
    on every seed the pages use.
  - **Visual result:** `compare.py` now covers every page (`--pages`), waits
    for every image, and replays Google Fonts so both sites get the same font
    bytes: Google sometimes serves a different Outfit build for the same URL,
    which shifted glyphs on a whole page by hundredths of a pixel.
    **Result:** 120 cases (5 pages × the 12 Phase 4 sizes × `es`/`en`), zero
    differing pixels and every box exact in all of them, same surf gap. The
    header menus and edition chip, opened, are pixel-identical too, and behave
    the same (Escape, outside press, link click).
  - **Known React defect, reproduced:** at 320 px in English the header's
    language switcher ends 1.08 px past the viewport (1 px of horizontal
    overflow), on every page and on both sites. It is a React layout issue,
    not a port difference; fixing it means changing both sites.
- **Phase 4c — done (2026-12-21).** The night hero (PR #8). React's hero now
  sits on a painted backdrop picked by `ACTIVE_SCENE` in `scenes.ts`. The
  live one is `poster`, a flat screen-print night drawn by a WebGL shader
  (`nightShader.ts`) with the designer's fronds in front (`HeroForeground`).
  The home page turns dark with it (`data-tone="dark"` on the hero and the
  venue band).
  - Only the live scene is ported (`landing/hero_scene.py`, files in
    `static/img/hero/`). The `svg`, `day` and `night` scenes stay in React
    only. The vector scene's template (`hero_decor.html`) is kept, off the
    page, and still tested against `HeroDecor`. If the committee flips the
    switch, port that scene and regenerate the golden.
  - `static/js/hero-scene.js` ports `startScene` for night scenes and
    carries both shaders verbatim. `generate.mjs` now writes `hero.json`
    (the live scene's numbers, file hashes and shaders), and
    `landing.test_hero` checks all three.
  - **One deliberate markup difference.** React picks the portrait variant
    in the browser before its first render; a server cannot. Django wraps
    the still in a `<picture>` with the same media query, so only one
    variant still downloads, and hands the numbers to the script in
    `data-scene`. The script sets the portrait crop (`object-position`) and
    restarts the shader on a fresh canvas when the screen turns.
    `core.test_pages` ignores `<picture>`, `<source>` and `data-scene`.
    `generate.mjs` renders React as a landscape screen (a stub `window`,
    present only while rendering).
  - **Visual result:** `compare.py` pins `performance.now()` to 0 so the
    shader draws the same instant on both sites, and waits for the canvas's
    first frame. Of the 120 cases, 117 have zero differing pixels. The hero
    canvas alone is byte-identical on both sites at every size tried
    (320–1440, both languages, repeated loads). The 3 exceptions are
    portrait phones (`320x568-en`, `375x667-es`, `390x844-en`), and the
    cause is the capture, not the port. A full-page screenshot resizes the
    viewport, which resizes and clears the canvas, and the shot can land
    before the next frame is drawn. Django against itself shows the same
    noise.
  - The 320 px English overflow above is now 2 px, still on both sites.
- **Phase 5 — cleanup done (2026-12-22).** The codebase is Django only.
  - `legacy-react/` removed; git history keeps it (through `27c4b2b` and
    earlier).
  - `.github/workflows/deploy.yml` (GitHub Pages) removed; `ci.yml` runs only
    the Django checks; `fly-deploy.yml` is the only deploy pipeline.
  - `web/golden/` keeps the frozen JSON snapshots; their generator
    (`generate.mjs`) and the parity script (`compare.py`) were removed with
    the React site. If the output must change deliberately, update the JSON
    and the tests in the same change (see `web/README.md`).
  - The hero artwork generators moved to `web/scripts/`.
  - `AGENTS.md`, `CLAUDE.md` and the READMEs rewritten for Django.
  - The port is complete, but the domain has not moved: on 2026-12-23
    `2027.pylatam.org` still served the last React build from GitHub Pages.
  - Remaining cut-over steps (see [pending.md](./pending.md)): root static
    files, `DJANGO_ALLOWED_HOSTS`, `fly certs add` plus the DNS record for
    `2027.pylatam.org`, the volume and backups once there is a database, and
    lifting `noindex`.

## Decision log

| Date       | Decision                                                                 | Status      |
| ---------- | ------------------------------------------------------------------------ | ----------- |
| 2026-11-12 | Move the React site to `legacy-react/`, build Django in `web/`           | Decided     |
| 2026-11-12 | Django runs **locally only** for now; nothing in `web/` is deployed      | Superseded (2026-11-14: test deploy) |
| 2026-11-12 | `deploy.yml` only fires on `legacy-react/**` changes, so it stays separate | Decided     |
| 2026-11-12 | Production hosting for Django (static export to GitHub Pages vs. server) | Decided: Fly.io (2026-11-14) |
| 2026-11-12 | Full Python port of the scene, not hybrid (`django-vite` serving React)  | Decided     |
| 2026-11-12 | Scene parity means identical SVG except React-generated (`useId`) ids    | Decided     |
| 2026-11-14 | Production runs on Fly.io: one always-on Machine, SQLite on a volume     | Decided     |
| 2026-11-14 | No staging deploy; previews run locally and are shared through ngrok     | Decided     |
| 2026-11-14 | Test deploy of `web/` to `pyconlat-2027-test.fly.dev`, auto-deployed from `main` | Decided     |
| 2026-12-22 | Django and Fly.io only: `legacy-react/` removed, GitHub Pages deploy retired | Done (cut-over cleanup) |

### Decided: hosting on Fly.io

Production moves to Fly.io at the cut-over (Phase 5). The landing page is
static today, but 2027 adds login, attendees and speakers inside this Django
app, so a server is needed anyway; a static export would only be a detour.

- **Shape.** One `shared-cpu-1x` Machine with 512 MB in `iad`, always on
  (`auto_stop_machines = "off"`, `min_machines_running = 1`), so there are no
  cold starts. About US$4/month with a 1 GB volume (prices checked
  2026-11-14; budget cap is US$10/month).
- **Database.** SQLite on a Fly volume. The expected load is about 200
  registrations, 500 at most. Consequences: a single Machine (a volume
  attaches to one Machine), a few seconds of downtime per deploy, and
  migrations run at container start, because `release_command` runs on a
  temporary Machine without the volume.
- **Backups.** Fly's daily volume snapshots plus continuous Litestream
  replication to object storage. Both must be in place before any real user
  data is stored.
- **Domain.** `2027.pylatam.org` moves from GitHub Pages to Fly
  (`fly certs add` plus a record in Google Cloud DNS) at the cut-over only.
- **Language.** The server keeps the Phase 2 resolution order (`?lang=` >
  cookie > `Accept-Language` > Spanish). URLs do not change.
- **Accounts.** Experiments run in a personal Fly organization. Production
  lives in a PyLatam organization with both maintainers as members.
- **Previews.** There is no staging deployment. New versions are shown from a
  maintainer's local `runserver`, shared through ngrok.
- **Rejected.** Static export to GitHub Pages (no room for login or a
  database); Render (free tier sleeps, and paid compute plus a database
  exceeds the budget); Railway (viable, but usage-based billing is less
  predictable); PythonAnywhere (US$10, little control); Cloud Run (ephemeral
  filesystem rules out SQLite, and custom-domain mapping is in Preview);
  Hetzner (about US$20/month in the US after the 2026 increases); a VPS
  (viable, but more maintenance than Fly for no gain at this size).

Until the cut-over, `deploy.yml` kept deploying `legacy-react/` to the real
domain; both were removed on 2026-12-22.

### Test deploy (2026-11-14), now the production app

`web/` started on a test app in the personal Fly organization
(<https://pyconlat-2027-test.fly.dev/>). It has since moved to the real app
**`pyconlat-2027`** in the **pylatam** organization, live at
<https://pyconlat-2027.fly.dev/> — the production shape (one Machine,
gunicorn, WhiteNoise, `web/Dockerfile`, `web/fly.toml`) without a volume,
because the site has no database yet. Every response still carries
`X-Robots-Tag: noindex` (`DJANGO_NOINDEX=1`) until the domain moves.

- **Name.** Fly's abuse filter rejects app names containing "latam", hence
  `pyconlat`. Custom domains are not affected.
- **Deploys.** `.github/workflows/fly-deploy.yml` runs the Django checks and
  then `flyctl deploy --remote-only` on pushes to `main` that touch `web/**`.
  It never runs on `pull_request`, so fork code never sees the token.
- **Secrets.** The repository is public. `DJANGO_SECRET_KEY` lives in
  `flyctl secrets`, and production refuses to start without it.
  `FLY_API_TOKEN` is a deploy token scoped to this one app, stored as an
  Actions secret. Third-party actions are pinned to commit SHAs.
- **First deploy.** On a first deploy Fly creates two Machines; pass
  `--ha=false` (or `flyctl scale count 1` afterwards).
- **Before the cut-over.** The app in the PyLatam organization with its own
  token — done (`pyconlat-2027`). Still to do: serve `og-image.jpg`, the
  favicon and the apple-touch-icon from the site root (they are in
  `web/staticfiles_root/` but answer only under `/static/`; checked
  2026-12-23, see [pending.md](./pending.md)); add `2027.pylatam.org` to
  `DJANGO_ALLOWED_HOSTS`; take `DJANGO_NOINDEX` off `fly.toml`; `fly certs add` plus a DNS
  record for `2027.pylatam.org`; add the volume and backups once there is a
  database; raise `DJANGO_HSTS_SECONDS`.

### Decided: full Python port of the scene

The scene is static SVG with no interaction, and the generators are about 220
lines of pure arithmetic. A hybrid would keep Node in the build permanently
and complicate the hosting decision for no user-facing gain. Rendering the
scene server-side also means it appears without JavaScript, which the React
site cannot do. The cost is careful numeric porting; see the Phase 3 pitfalls
under Progress.
