# CLAUDE.md

**Read [AGENTS.md](./AGENTS.md) first.** It is the single source of truth for
this repository: scope, language policy, architecture, design tokens and the
non-negotiables. This file only records what is specific to working here with
Claude Code, so the two documents cannot drift apart.

## The site is Django only

The React + Vite site (`legacy-react/`) was removed at the cut-over on
2026-12-22. Everything lives in `web/` and deploys to Fly.io. The migration
plan, decision log and the frozen golden snapshots the tests compare against:
[docs/django-migration.md](./docs/django-migration.md).

- Production hosting is **Fly.io**, one always-on Machine with SQLite on a
  volume (see "Decided: hosting on Fly.io" in the migration doc). `web/`
  deploys to **`pyconlat-2027`** in the **pylatam** Fly organization, live at
  <https://pyconlat-2027.fly.dev/> (`noindex` for now), through
  `fly-deploy.yml` on pushes to `main`.
- **The domain has not moved yet** (checked 2026-12-23): `2027.pylatam.org`
  still serves the last React build from GitHub Pages, which can no longer be
  redeployed. Open cut-over steps: [docs/pending.md](./docs/pending.md).
- Fly rejects app names containing "latam" (abuse filter), hence `pyconlat`.
- The repository is public. Secrets live only in `flyctl secrets` and GitHub
  Actions secrets; never in `fly.toml`, the Dockerfile or the code.
- There is no staging environment. Previews run on a local `runserver`
  shared through ngrok.
- Never push or deploy without being asked: the user reviews everything locally
  first.

## Environment

The repo lives in WSL (`~/2027-website`) and is opened from Windows through
`\\wsl.localhost\Ubuntu\…`. Git refuses that path ("dubious ownership"), so
run tooling inside WSL:

```powershell
wsl -d Ubuntu -- bash -lc "cd ~/2027-website && git status"
wsl -d Ubuntu -- bash -lc "cd ~/2027-website/web && uv run python manage.py runserver"
```

Node is no longer needed: the build is `uv sync` + Django, nothing else.

## The three things most likely to trip you up

1. **Scope is intentionally tiny.** This landing page says only what the
   official key art says: "PyCon Latam 2027 / Nos vemos en Punta Cana,
   República Dominicana", plus the confirmed dates (26 – 29 August 2027), an
   "About" section and the code of conduct (both carried over from the 2019
   site; see AGENTS.md §1). Do not helpfully add an agenda, speakers, a
   countdown or a registration form — inventing details about a real
   conference is a defect, not a feature.

2. **Two languages, two registers.** The site is bilingual (Spanish primary,
   English secondary); the _codebase_ is English-only. Comments, identifiers,
   commit messages and Markdown are English. Spanish lives in
   `web/core/dictionary.py` (the `ES` dictionary) and nowhere else.

3. **Verify visually, at several sizes.** CSS here is tuned against real
   screenshots, not guessed. After any layout or typography change, run the
   site and capture at least 390×844, 768×1024, 1440×900 and 1920×1080 and
   look at them. Check for horizontal overflow and for a dead band opening up
   between the headline and the surf.

## Verification loop

CI runs exactly these four (`.github/workflows/ci.yml`):

```bash
cd web
uv run ruff format --check . && uv run ruff check . && uv run python manage.py check && uv run python manage.py test
```

The tests compare the scene, every stylesheet, the dictionary and every page
against the frozen snapshots in `web/golden/*.json`. If a change deliberately
alters the output, update the golden JSON and the tests in the same change and
say so in the commit. Run the loop for everything you touched before reporting
a change as done.

## House style

- Add copy by adding a key to `ES` in `web/core/dictionary.py` and to `EN`
  (a test fails if they differ) and rendering it with `{% t "key" %}`. Never
  inline a user-facing string in a template.
- Never hardcode a colour, font or duration; read a token from
  `web/static/css/tokens.css`. The five brand colours come from the official
  logo.
- Event facts (dates, venue, URLs) live in `web/core/content.py`. Templates
  never inline them.
- **Never redraw the logo, and never redraw supplied artwork.** `brand_mark`
  inlines the designer's mark (`web/core/assets/pycon-latam-rd-mark.svg`);
  `{% brand_shape %}` inlines the supplied leaves, corals and dots. Check the
  catalogue in `web/core/decor/shapes.py` _before_ drawing anything new.
- Scenery with no supplied artwork builds on the generators in `web/core/svg/`
  (`ribbon_path`, `canopy_blobs`) rather than hand-written path data, and goes
  in `web/core/decor/` as pure functions that return markup and know nothing
  about where they sit. Python and JS round and print numbers differently;
  every number written into SVG goes through `web/core/svg/numbers.py`, never
  `str()`/f-strings. Read the Phase 3 pitfalls in `docs/django-migration.md`
  before touching the maths.
- Every decor item must set its own `width` in `web/static/css/hero-decor.css`.
  Forget it and the fallback in the base rule keeps it small instead of covering
  the page — but that fallback is a safety net, not a size.
- Randomness in artwork is always seeded (`create_random`). Python's `random`
  in a shape is a bug: it reshuffles the scene on every render and can never
  match the golden sequences.
- Prefer editing a token or a `clamp()` over adding a new media query.