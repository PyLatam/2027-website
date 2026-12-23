# PyCon Latam 2027 — Website

Landing page for **PyCon Latam 2027**, 26 – 29 August 2027 in Punta Cana,
Dominican Republic. Live at [2027.pylatam.org](https://2027.pylatam.org).

The site is a single announcement screen, bilingual (Spanish primary, English
secondary). It deliberately says only what the official key art says, plus the
confirmed dates.

## Django site (`web/`)

Python 3.14 · Django · [uv](https://docs.astral.sh/uv/) · plain CSS · two
small vanilla JS files

```bash
cd web
uv sync
uv run python manage.py runserver   # http://127.0.0.1:8000/  (?lang=en for English)
```

Layout, checks and the golden-test setup: [web/README.md](./web/README.md).

The site was ported from React + Vite to Django, keeping it visually
identical; the React site (`legacy-react/`) was removed at the cut-over on
2026-12-22 and lives on in git history. Plan, phases and decision log:
[docs/django-migration.md](./docs/django-migration.md). Frozen snapshots of
what the React site rendered (`web/golden/*.json`) are still what the tests
compare against.

## Deployment

Pushing to `main` changes in `web/` runs the Django checks and deploys to
Fly.io (`.github/workflows/fly-deploy.yml`, which only fires on `web/**`), to
the app **`pyconlat-2027`** in the **pylatam** organization, live at
<https://pyconlat-2027.fly.dev/> (`noindex` for now). It needs a
`FLY_API_TOKEN` Actions secret: a deploy token scoped to that app (`flyctl
tokens create deploy -a pyconlat-2027 -o pylatam`). The real domain moves to
Fly at the cut-over (`fly certs add` plus a DNS record for
`2027.pylatam.org`).

There is no staging environment: previews run on a local `runserver` shared
through ngrok.

## Contributing

Read [AGENTS.md](./AGENTS.md) — it covers scope, the language policy, the
architecture and the design tokens.

## License

See [LICENSE](./LICENSE).