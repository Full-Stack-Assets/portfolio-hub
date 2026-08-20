# Full-Stack-Assets Portfolio Hub

This repository has two intentionally separate surfaces:

- `pages-site/index.html` plus `data/portfolio.json` is the approved, read-only
  GitHub Pages production surface.
- `app/` is the server-capable Next.js workspace. Authentication and other
  server-side behavior are not bundled into the static Pages artifact.

## Local verification

```bash
npm ci
npm run build
npm run lint
npx tsc --noEmit
node -e "JSON.parse(require('fs').readFileSync('data/portfolio.json', 'utf8'))"
```

To preview the actual Pages payload, serve `pages-site/` with
`data/portfolio.json` copied beside it as `portfolio.json`.

## Production deployment

`.github/workflows/deploy-pages.yml` assembles `_site/`, validates the canonical
portfolio JSON, uploads the artifact, and deploys it through GitHub Pages. Pull
requests run the same assembly and validation without deploying.

One-time administrator requirement: open **Settings → Pages** and select
**GitHub Actions** as the source. Until Pages is enabled, `configure-pages`
returns `Not Found`; that is a repository-setting gate, not a build failure.
