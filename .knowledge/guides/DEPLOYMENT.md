# GitHub Pages Deployment Guide

## Where the site lives

- **Live site**: <https://tailwind.makeboldspark.com/>, served from the **domain root**.
- `apps/demo-app/public/CNAME` holds `tailwind.makeboldspark.com`. GitHub Pages publishes it with the site.
- The old project URL `https://makeboldsolutions.github.io/TailwindSpark/` returns a 301 redirect to the custom domain.

Because the site is served from the root, production builds **must** use base `/` (`VITE_BASE_URL=/`). A build with any other base, such as `/TailwindSpark/`, references assets under a path that does not exist on the custom domain, and the page renders blank.

## Automatic deployment

A single workflow, `.github/workflows/deploy.yml`, builds and publishes the site. It runs on:

- **Pushes to `main`**: validate, build and deploy.
- **Pull requests to `main`**: validate and build only, with no deploy.
- **Hourly** (cron `47 * * * *`): re-sync the public data snapshots and redeploy, so the project, repository and article listings stay current without a commit.
- **Manual runs** (`workflow_dispatch`).

The `build` job runs these steps in order:

1. Install with `npm ci`.
2. Lint, check formatting (`npm run format:check`), type-check, and run the snapshot-script checks.
3. Run the security audit (`npm audit --audit-level moderate`).
4. Run unit tests and coverage.
5. Build the design tokens and UI components.
6. Run `npm run sync:data`. Each sync script falls back to the committed snapshot if its source is unreachable or invalid.
7. Build the demo app with `VITE_BASE_URL: /`.
8. Run the Playwright smoke tests against `vite preview`.
9. Upload `dist/` as the Pages artifact.

Any failing step stops the run. The `deploy` job then publishes the artifact. It runs in the `pages` concurrency group, so only one deployment happens at a time, and a newer run waits instead of cancelling one mid-publish.

The hourly run uses the same checks as a push. A newly published `npm audit` advisory therefore pauses the hourly data refresh until it is fixed.

## Configuration details

- **Base URL**: `apps/demo-app/vite.config.ts` uses `process.env.VITE_BASE_URL` for production builds. Without it, the build falls back to `/TailwindSpark/`, so CI must always set it.
- **Routing**: `BrowserRouter` (path-based URLs such as `/apps/projects`).
- **Deep links**: `apps/demo-app/public/404.html` implements the SPA GitHub Pages redirect pattern with `pathSegmentsToKeep = 0` (correct for a root-served custom domain). It rewrites an unknown path into a query string that the app restores on load, so refreshing a nested route works.
- **Build output**: the demo app emits to the repository-root `dist/` (`outDir: '../../dist'`), which the workflow uploads as the Pages artifact.
- **Asset caching**: Vite emits content-hashed file names (`assets/js/[name]-[hash].js`, `assets/styles/…`, `assets/images/…`), so a new deploy never serves stale code. GitHub Pages sets its own `Cache-Control` (currently `max-age=14400`); the repository cannot change it.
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
- **Deployment didn't run**: check the Actions tab. Lint, format, type-check, the security audit, the unit tests and the smoke tests all gate `deploy.yml`.
- **Data looks stale**: open the latest hourly `deploy.yml` run. If it failed, the refresh is paused until the failing check is fixed. If it passed, check its `Sync public data snapshots` log for a "Using existing snapshot after refresh failure" warning.
- **Deep-link 404 on refresh**: confirm `404.html` is in the published artifact and still has `pathSegmentsToKeep = 0`.
- **Pages settings**: the source must be "GitHub Actions", and the workflow needs `pages: write` and `id-token: write` permissions.
