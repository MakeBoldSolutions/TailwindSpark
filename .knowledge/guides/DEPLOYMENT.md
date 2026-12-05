# GitHub Pages Deployment Guide

## Where the site lives

- **Live site**: <https://tailwind.makeboldspark.com/>, served from the **domain root**.
- `apps/demo-app/public/CNAME` holds `tailwind.makeboldspark.com`. GitHub Pages publishes it with the site.
- The old project URL `https://makeboldsolutions.github.io/TailwindSpark/` returns a 301 redirect to the custom domain.

Because the site is served from the root, production builds **must** use base `/` (`VITE_BASE_URL=/`). A build with any other base, such as `/TailwindSpark/`, references assets under a path that does not exist on the custom domain, and the page renders blank.

## Automatic deployment

Pushes to `main` run `.github/workflows/deploy.yml`:

1. Install with `npm ci`, then run the security audit (`npm audit --audit-level moderate`).
2. Lint, check formatting (`npm run format:check`), type-check, and run the snapshot-script checks.
3. Run unit tests and coverage.
4. Build the demo app with `VITE_BASE_URL: /` and run the Playwright smoke tests against `vite preview`.
5. Upload `dist/` as the Pages artifact and deploy it.

A failing step stops the deployment.

`.github/workflows/deploy-optimized.yml` also publishes `dist/` to Pages on pushes to `main`. Both workflows share the `pages` concurrency group, so whichever finishes last determines what is live. That workflow must build with the same base (`/`).

## Configuration details

- **Base URL**: `apps/demo-app/vite.config.ts` uses `process.env.VITE_BASE_URL` for production builds. Without it, the build falls back to `/TailwindSpark/`, so CI must always set it.
- **Routing**: `BrowserRouter` (path-based URLs such as `/apps/projects`).
- **Deep links**: `apps/demo-app/public/404.html` implements the SPA GitHub Pages redirect pattern with `pathSegmentsToKeep = 0` (correct for a root-served custom domain). It rewrites an unknown path into a query string that the app restores on load, so refreshing a nested route works.
- **Build output**: the demo app emits to the repository-root `dist/` (`outDir: '../../dist'`), which the workflows upload as the Pages artifact.
- **Asset caching**: Vite emits content-hashed file names (`assets/js/[name]-[hash].js`, `assets/styles/…`, `assets/images/…`), so assets can be cached long-term.
- **Security headers**: GitHub Pages does not support custom response headers. `apps/demo-app/public/_headers` only takes effect behind a host that honors it.

## Manual build

```bash
npm ci
VITE_BASE_URL=/ npm run build:deploy   # output in dist/
```

On Windows Git Bash, prefix with `MSYS_NO_PATHCONV=1`. Otherwise `/` is rewritten into a Windows path and the build gets the wrong base.

## Local development

```bash
npm run dev   # http://localhost:5173/
```

## Troubleshooting

- **Blank page, assets 404**: the deployed build used the wrong base. Inspect the `<script src>` paths in the live HTML; they must start with `/assets/`.
- **Deployment didn't run**: check the Actions tab. The security audit, lint, format, type-check, test and smoke-test steps all gate `deploy.yml`.
- **Deep-link 404 on refresh**: confirm `404.html` is in the published artifact and still has `pathSegmentsToKeep = 0`.
- **Pages settings**: the source must be "GitHub Actions", and the workflow needs `pages: write` and `id-token: write` permissions.
