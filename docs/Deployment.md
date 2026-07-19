# Deployment

CareerFlow AI is designed for **zero-config Vercel** deploys with mock data.

**Maintainer:** Lokesh Reddy ([@lokeshreddygoli](https://github.com/lokeshreddygoli))  
**Repository:** https://github.com/lokeshreddygoli/careerflow-ai  
**Live demo:** https://careerflow-ai.vercel.app

## Method A — GitHub ↔ Vercel Integration (recommended)

1. Push / use [lokeshreddygoli/careerflow-ai](https://github.com/lokeshreddygoli/careerflow-ai)
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Framework preset: **Next.js** (auto-detected)
4. Set environment variable:

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_APP_URL` | `https://careerflow-ai.vercel.app` |

5. Deploy — every push to `main` creates a production deploy; PRs get preview URLs

No `DATABASE_URL` required for the demo.

## Method B — GitHub Actions + Vercel CLI

Used by `.github/workflows/deploy.yml` after CI succeeds.

### Required GitHub Secrets

| Secret | How to get it |
|--------|----------------|
| `VERCEL_TOKEN` | [vercel.com/account/tokens](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID` | `.vercel/project.json` after `vercel link` → `orgId` |
| `VERCEL_PROJECT_ID` | same file → `projectId` |

### One-time local link

```bash
npm i -g vercel
vercel login
vercel link
# copy orgId / projectId into GitHub Secrets
```

### Manual dispatch

Actions → **Deploy** → Run workflow

## CI gate

`.github/workflows/ci.yml` runs on every push/PR:

1. `npm ci`
2. `type-check`
3. `lint`
4. `test`
5. `build`

Deploy only proceeds when CI is green (`workflow_run`).

## Environment variables

See [`.env.example`](../.env.example).

## Prisma (future)

Schema lives in `prisma/schema.prisma`. When connecting Postgres:

```bash
# .env
DATABASE_URL="postgresql://..."
npx prisma generate
npx prisma db push
```

Until then, all product data is served from `src/data/`.
