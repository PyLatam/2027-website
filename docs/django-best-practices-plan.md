# Django best-practices audit and plan

Audit of `web/` against the guide at
<https://django-best-practices.readthedocs.io/> (a frozen fork of
*django-reusable-app-docs*; its sub-pages 404 on Read the Docs, so this audit
maps its 15 published table-of-contents sections and notes where the 2008-era
advice has been superseded by current Django practice), plus the project's own
rules in `AGENTS.md`.

Method: read every config and app file, ran `manage.py check`,
`manage.py check --deploy` (with production-shaped env), and
`manage.py test` (84 tests, all pass), inspected the installed Django 6.1.3
source for the behaviours cited below, and checked git tracking of every
runtime asset.

**Verdict: the folder structure is correct and the project follows the guide's
intent closely — with one real production bug (P0) and a few small cleanups.**

---

## Guide section → status

| Guide section        | Status   | Notes                                                                                                                                  |
| -------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Coding Style         | ✅       | `ruff format` + `ruff check` with `E,F,W,I,UP,B,SIM,DJ,S` (Django and security rules included); CI enforces both.                        |
| Django Projects      | ✅       | `manage.py` + `config/` package (`settings`, `urls`, `wsgi`, `asgi`) + apps beside it. The `config/` package name is the modern convention; the guide's project-named package is equivalent. |
| Settings             | ✅       | Env-driven, no secrets in the repo, `ImproperlyConfigured` guard when `DJANGO_DEBUG=0` without a key, production hardening block. The guide's split `local/production` settings files are overkill for a site this size; the single env-driven file is the right call here. |
| URLconf              | ✅       | Root `urls.py` is one `include()`; pages live in `landing/urls.py`.                                                                     |
| WSGI File            | ✅       | Standard `config/wsgi.py` (+ `asgi.py`).                                                                                                 |
| Local Applications   | ✅       | Apps inside the project tree (`core`, `landing`).                                                                                       |
| Templates            | ✅       | App templates namespaced: `landing/templates/landing/*.html`; project shell in top-level `templates/` (`base.html`, `shell/`, `icons/`). Exactly the guide's two-level layout. |
| Static Media         | ✅       | `STATICFILES_DIRS` + `collectstatic` + WhiteNoise (hashed, manifest storage in prod). The guide's *per-app* `static/` dirs exist to make apps reusable; this is a single project, so one top-level `static/` is correct. |
| Django Applications  | ✅       | Each app has what it needs: `apps.py` (auto-discovered by Django ≥ 3.2 — verified in 6.1.3 source), `templatetags/`, tests. No unused `models.py`/`admin.py`/migrations (no database, by design). |
| Code Organization    | ✅       | `core` is split into small focused modules instead of one `models.py`-style dump — the guide's layout is a minimum, not a ceiling.       |
| Models / Managers    | n/a      | No database, no models. See "When the database arrives (2027)" below.                                                                    |
| Deployment           | ✅       | Superseded by modern practice: Docker + gunicorn + WhiteNoise + Fly.io instead of mod_wsgi. Non-root user, frozen deps, build-time `collectstatic`, health checks, deploy token scoped to one app, SHA-pinned Actions. |
| Project Bootstrapping| ✅       | Standard `manage.py`; `uv` with a committed `uv.lock` (modern replacement for the guide's virtualenv/pip advice).                        |
| Servers              | n/a      | No Apache/nginx to configure — Fly's proxy terminates TLS and redirects HTTP (`force_https`).                                           |

`manage.py check --deploy` reports only the five warnings expected for this
architecture (no CSRF middleware because there are no forms; HSTS subdomains/
preload are cut-over items; SSL redirect is handled by Fly; the weak-key
warning was an artifact of the throwaway test key). Production must keep a
long, random `DJANGO_SECRET_KEY` in `flyctl secrets` to stay clear of W009.

---

## Findings and plan

### P0 — `web/staticfiles_root/` is not in git; production is missing three assets

`config/settings.py` collects `staticfiles_root/` to the top of `STATIC_ROOT`
so `og-image.jpg`, `favicon.svg` and `apple-touch-icon.png` answer at the site
root, and `templates/base.html` references all three on every page. The
directory exists on disk but has **never been committed** (`git log` for the
path is empty; `git status` shows it untracked, despite the `!web/staticfiles_root/`
negation in `.gitignore` that was clearly meant to track it).

Consequence: the Docker build (`COPY . .` from the GitHub checkout) never sees
the directory; `collectstatic` skips missing `STATICFILES_DIRS` entries with
only a `staticfiles.W004` warning (verified in Django 6.1.3
`staticfiles/finders.py`), so the deployed image lacks the three files and
**`/favicon.svg`, `/apple-touch-icon.png` and `/og-image.jpg` 404 on
https://pyconlat-2027.fly.dev/** — broken favicon and social preview on a
public site. (The W004 warning is visible in the deploy workflow's build log.)

Fix:

```bash
git add web/staticfiles_root/
git commit -m "Track staticfiles_root: favicon, apple-touch-icon and og-image"
```

Then redeploy and verify: `https://pyconlat-2027.fly.dev/og-image.jpg`,
`/favicon.svg`, `/apple-touch-icon.png` all return 200, and the favicon
appears in a browser tab. No code change is needed — settings and
`.dockerignore` already handle the directory correctly once it is tracked.

### P1 — Pin the Python version: local venv is 3.15, production image is 3.14

`pyproject.toml` says `requires-python = ">=3.14"`, `web/Dockerfile` is
`python:3.14-slim`, and `AGENTS.md`/`README.md` say 3.14 — but the local
`.venv` resolved to **Python 3.15** (uv picks the newest interpreter when
unconstrained). Local and production should run the same interpreter.

Fix (recommended): add `web/.python-version` containing `3.14` (uv and pyenv
both read it; the `.gitignore` line for it is commented out, so it is meant to
be tracked), then `uv sync` to rebuild the venv on 3.14. Alternative: move the
Dockerfile and docs to 3.15 instead — but pick one and make all four agree.

### P1 — Remove the stray `runs.json`

`runs.json` at the repo root is an untracked dump of GitHub Actions API
workflow runs (46 runs). It is scratch data, not project content. Delete it
(or, if it is wanted temporarily, add it to `.gitignore`).

### P2 — Stale deployment URL in `fly-deploy.yml`

`.github/workflows/fly-deploy.yml` sets the deployment environment
`url: https://pyconlat-2027-test.fly.dev/`, but the app in `web/fly.toml` is
`pyconlat-2027` (live at `https://pyconlat-2027.fly.dev/`). Update the URL so
the GitHub deployment UI points at the real site.

### P2 — Cosmetic consistency (optional, low priority)

- **Test module naming is mixed**: `core/tests.py`, `landing/tests.py`
  alongside `core/test_pages.py`, `core/test_scene.py`, `landing/test_hero.py`.
  Django's runner discovers both (`test*.py`), and all 84 pass — but picking
  one convention (`tests/` package or `test_*.py`) would be tidier. Only worth
  doing while touching those files; do not churn for its own sake.
- **`.dockerignore` could exclude `scripts/`** (the Pillow/numpy artwork
  generators are not needed at runtime). Harmless as-is.
- **No `LOGGING` config.** Defaults are fine for a landing page; revisit if
  error visibility matters (e.g. when the database arrives).

### When the database arrives (2027 — login, attendees, speakers)

Not actionable now, but decide these up front so they are not surprises:

- Set `DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"` **before** the
  first model, or the first migration triggers Django's W042 warning.
- Add `django.contrib.contenttypes`, `auth`, `sessions`, `admin` (and the CSRF
  middleware) as needed — `CsrfViewMiddleware` becomes required the moment
  there is a form (currently `check --deploy` W003, correctly absent).
- Revisit `SECURE_HSTS_SECONDS` (raise from 1 hour), `SECURE_HSTS_PRELOAD`,
  and a settings split if per-environment divergence grows.
- SQLite on a volume is already the decided plan (`AGENTS.md` § 8).

---

## Already correct — do not churn

- Single env-driven `settings.py` with a hard production guard (the guide's
  split-settings advice predates env vars and 12-factor; this is better).
- No database / no unused `contrib` apps / no dead `models.py`.
- App config auto-discovery (`core/apps.py`, `landing/apps.py` with plain
  names in `INSTALLED_APPS`) — the modern mechanism, verified against the
  Django 6.1.3 source.
- Namespaced app templates + project-level `templates/` — exactly the guide's
  layout.
- Top-level `static/` instead of per-app static dirs — correct for a
  single-project site (per-app dirs are a reusable-app convention).
- Thin root URLconf, `include()`-only.
- WhiteNoise directly after `SecurityMiddleware`, manifest storage only in
  production, `collectstatic` at image build.
- CI: ruff format, ruff check, `manage.py check`, `manage.py test` on every
  PR/push; deploy workflow never runs on `pull_request`, token scoped to one
  app, actions pinned by SHA, concurrency guarded.
- Golden-snapshot tests as guardrails, seeded randomness, deterministic
  artwork — beyond the guide, and the project's own strongest practice.

## Verification checklist after the fixes

1. `git status` clean; `git ls-files web/staticfiles_root/` lists the three files.
2. `uv run ruff format --check . && uv run ruff check . && uv run python manage.py check && uv run python manage.py test` — all pass (84 tests).
3. `uv run python -c "import sys; print(sys.version)"` matches `web/.python-version` and the Dockerfile base image.
4. After deploy: `/`, `/favicon.svg`, `/apple-touch-icon.png`, `/og-image.jpg` return 200; favicon renders in the browser tab; a social-card preview shows the image.