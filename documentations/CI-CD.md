# CI/CD Pipelines

Continuous integration and production deployment are split into dedicated GitHub Actions pipelines under `.github/workflows/`.

## Pipeline Topology

```text
pull_request / push (master, development) / workflow_dispatch
  └─ CI (.github/workflows/ci.yml)
       ├─ Quality & Ultracite (.github/workflows/ci-quality.yml)
       │    ├─ npm run typecheck
       │    ├─ npm exec -- ultracite doctor
       │    ├─ npm run lint:ci (biome ci .)
       │    └─ npm audit --audit-level=low --omit=optional
       ├─ Edge & Architecture (.github/workflows/ci-edge-architecture.yml)
       │    ├─ npm run test:edge
       │    ├─ npm run test:architecture
       │    └─ Cypress frontend-boundaries.cy.js
       ├─ SSR, E2E & Build (.github/workflows/ci-e2e-build.yml)
       │    ├─ npm run test:ssr
       │    ├─ Next.js dev server + Cypress youtube-livestream.cy.ts
       │    ├─ npm run build
       │    └─ npm run test:ssr:production
       └─ CI Gate (requires all three CI pipelines to succeed)

CI completed on master with conclusion == success
  └─ CD - Netlify Production (.github/workflows/cd-netlify.yml)
       └─ netlify deploy --build --prod (exact verified commit SHA)
```

## Deployment Gating

- **CI failure blocks deployment**: `CD - Netlify Production` is triggered only by `workflow_run` when the `CI` workflow finishes on `master` with `conclusion == 'success'` (from `push` or `workflow_dispatch`). Any failure in `Quality & Ultracite`, `Edge & Architecture`, or `SSR, E2E & Build` causes `CI` to fail and prevents deployment.
- **No direct deploy bypass**: `cd-netlify.yml` has no `push` or `workflow_dispatch` trigger, so deployments cannot bypass CI.
- **Pull requests never deploy**: Pull requests run `CI` only (`workflow_run.event == 'pull_request'` is excluded from `cd-netlify.yml`).
- **Disable Netlify Git auto-builds**: In the Netlify site dashboard, disable automatic Git-triggered production builds so GitHub Actions `CD - Netlify Production` is the sole production release trigger. Also configure GitHub branch protection on `master` to require `CI / CI Gate`.

## Required GitHub Configuration

Create a GitHub Actions environment named `production` and add these secrets:

- `NETLIFY_AUTH_TOKEN`: Netlify personal access token for CI deployments
- `NETLIFY_SITE_ID`: Netlify site/project ID

Optional repository variables (`Settings → Secrets and variables → Actions → Variables`):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

If those `NEXT_PUBLIC_*` variables are not set in GitHub Actions, `netlify deploy --build --prod` uses the variables configured in your Netlify site settings.

## Ultracite & Biome Notes

- `icarecenter-frontend/biome.jsonc` extends `ultracite/core` and `ultracite/react`.
- `CI - Quality & Ultracite` runs both `npm exec -- ultracite doctor` and `npm run lint:ci` (`biome ci .`) because `ultracite@6.5.1 check` does not parse Biome 2.5.8 JSON output and exits `0` on errors. Using `biome ci .` enforces the Ultracite configuration and fails CI on any formatting, lint, or import/attribute error.
