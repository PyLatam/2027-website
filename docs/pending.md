# Pending

What is still open, as of 2026-12-23. Operational items first, then code
cleanups, then the 2027 decisions. The full audit is in
[django-best-practices-plan.md](./django-best-practices-plan.md); the
cut-over steps also live in [django-migration.md](./django-migration.md)
("Before the cut-over").

## Operational (humans, not code)

- [ ] **Verify the production `DJANGO_SECRET_KEY`.** It must be set in
      `flyctl secrets` (production refuses to start without it) and be long
      and random — `check --deploy` warns (W009) under 50 characters. Rotate
      if it is short: `flyctl secrets set DJANGO_SECRET_KEY="$(openssl rand -base64 64)"`.
- [ ] **Move the domain.** `2027.pylatam.org` still points at GitHub Pages
      (checked 2026-12-23) and serves the last React build. First add
      `2027.pylatam.org` to `DJANGO_ALLOWED_HOSTS` in `web/fly.toml` (it is
      missing, so Django would answer 400), then `fly certs add` and change
      the DNS record.
- [x] **CSP header verified in production** (2026-12-23).
- [ ] **Raise HSTS at the domain cut-over.** `DJANGO_HSTS_SECONDS` is 3600
      (one hour) while the site lives on fly.dev; raise it (e.g. one year)
      when `2027.pylatam.org` moves to Fly.
- [ ] Take `DJANGO_NOINDEX = "1"` off `fly.toml` when the real domain goes
      live, so the site stops telling search engines to skip it.

## Code: blocks the domain move

- [ ] **Serve the root files at the root.** On 2026-12-23, with `7202de8`
      deployed, `/favicon.svg`, `/apple-touch-icon.png` and `/og-image.jpg`
      still return 404 on Fly. `STATICFILES_DIRS` publishes
      `web/staticfiles_root/` under `/static/` (those URLs return 200), while
      `templates/base.html` links to the root. Likely fix: point
      `WHITENOISE_ROOT` at `staticfiles_root/`, with a test for the three URLs.

## Code (optional, do when touching the files)

- [ ] **Strict CSP (remove `'unsafe-inline'` from `style-src`).** The only
      blocker is one inline `style="object-position:…"` attribute in
      `landing/templates/landing/hero_scene.html` (developer-supplied value,
      not user input). Refactor it into a CSS class, update
      `golden/pages.json` in the same change (AGENTS.md rule), then drop
      `'unsafe-inline'` from `CSP_POLICY` in `core/middleware.py`.
- [ ] **Optional hardening headers:** a `Permissions-Policy`
      (`camera=(), microphone=(), geolocation=()`) and a
      `/.well-known/security.txt`. Nice-to-haves for a conference site.
- [ ] **Test-file naming is mixed:** `core/tests.py` and `landing/tests.py`
      alongside `core/test_pages.py`, `core/test_scene.py` and
      `landing/test_hero.py`. Django's runner finds both; pick one convention
      only while touching those files.
- [ ] `.dockerignore` could exclude `scripts/` (the artwork generators are
      not needed at runtime).

## When the database arrives (2027: login, attendees, speakers)

- [ ] Set `DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"` **before**
      the first model (or the first migration warns W042).
- [ ] Add `django.contrib.contenttypes`, `auth`, `sessions`, `admin` as
      needed, and `CsrfViewMiddleware` — required the moment there is a form
      (today's W003 is expected: the site has none).
- [ ] SQLite on a volume + backups (decided 2026-11-14; see AGENTS.md § 8).
- [ ] Revisit `SECURE_HSTS_SECONDS`, `SECURE_HSTS_PRELOAD` and whether the
      settings file needs splitting as environments diverge.

## Deliberately not doing

- **`SECURE_SSL_REDIRECT = True`** — Fly's proxy already terminates TLS and
  redirects HTTP (`force_https` in `fly.toml`); enabling it in Django behind
  the proxy risks redirect loops for no gain.
- **Splitting settings into `local`/`production` files** — the single
  env-driven `config/settings.py` with a hard production guard covers every
  case this site has; the guide's split predates env vars and 12-factor.
- **Per-app `static/` directories** — that convention exists for reusable
  apps; this is a single project, so one top-level `web/static/` is correct.