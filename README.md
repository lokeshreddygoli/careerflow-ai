# CareerFlow AI

<p align="center">
  <img src="public/og/og-default.svg" alt="CareerFlow AI — Find smarter. Apply faster. Get hired." width="100%" />
</p>

<p align="center">
  <strong>Find smarter. Apply faster. Get hired.</strong><br/>
  Production-quality AI-powered job board by <a href="https://github.com/lokeshreddygoli">Lokesh Reddy</a>
</p>

<p align="center">
  <a href="https://github.com/lokeshreddygoli/careerflow-ai/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/lokeshreddygoli/careerflow-ai/ci.yml?branch=main&label=CI&style=flat-square" alt="CI" /></a>
  <a href="https://careerflow-ai.vercel.app"><img src="https://img.shields.io/badge/Live-Demo-10B981?style=flat-square" alt="Live Demo" /></a>
  <a href="https://vercel.com"><img src="https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel" alt="Vercel" /></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/a11y-WCAG%20AA-7C3AED?style=flat-square" alt="Accessibility" />
</p>

<p align="center">
  <a href="https://careerflow-ai.vercel.app">Live Demo</a> ·
  <a href="https://github.com/lokeshreddygoli/careerflow-ai">Repository</a> ·
  <a href="#features">Features</a> ·
  <a href="docs/Architecture.md">Architecture</a> ·
  <a href="docs/Deployment.md">Deploy</a>
</p>

---

## Live Demo

- **App:** [https://careerflow-ai.vercel.app](https://careerflow-ai.vercel.app)
- **Repository:** [github.com/lokeshreddygoli/careerflow-ai](https://github.com/lokeshreddygoli/careerflow-ai)
- **Author:** [Lokesh Reddy](https://github.com/lokeshreddygoli) (`@lokeshreddygoli`)

---

## Features

| Area | Highlights |
|------|------------|
| **Landing** | Animated hero, mouse-follow glow, live counters, glass search + suggestions, floating job cards |
| **Jobs** | Search, multi-filters, sort, grid/list, pagination, skeletons, salary insights |
| **Job detail** | Tabs, sticky apply, share/copy/compare, related roles, JobPosting + Breadcrumb JSON-LD |
| **Companies** | Premium cards + company pages with open positions |
| **Post Job** | Zod + React Hook Form, toast + confetti success |
| **Saved** | localStorage bookmarks + recently viewed |
| **Compare** | Side-by-side comparison (up to 3) |
| **AI Resume Match** | PDF/demo resume, match %, confidence, skill groups, learning paths |
| **DX** | Dark mode, ⌘K command palette, progress bar, offline banner, skip link |
| **Engineering** | CI/CD, Vitest, Playwright, Husky, Commitlint, Dependabot |

---

## Architecture

```
Browser (theme · localStorage · pdfjs · cmdk)
        │
        ▼
Next.js 15 App Router
  ├─ Server Components (SEO, SSG job/company pages)
  └─ Client Components (filters, forms, AI match, motion)
        │
        ▼
Domain (data/ · lib/match-engine · validations · hooks)
        │
        ▼
Prisma schema (Postgres-ready, mock data today)
```

Full write-up: [docs/Architecture.md](docs/Architecture.md)

---

## Tech stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript 5
- **Styling:** Tailwind CSS v4 · CVA · Framer Motion
- **Forms:** React Hook Form · Zod
- **UX:** next-themes · Sonner · cmdk · Lucide
- **Quality:** ESLint · Prettier · Husky · Commitlint · Vitest · Playwright
- **CI/CD:** GitHub Actions · Vercel

---

## Getting started

### Prerequisites

- Node.js **20+**
- npm 10+

### Install & run

```bash
git clone https://github.com/lokeshreddygoli/careerflow-ai.git
cd careerflow-ai
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | ESLint (zero warnings) |
| `npm run type-check` | `tsc --noEmit` |
| `npm run test` | Vitest unit/component |
| `npm run test:e2e` | Playwright E2E |
| `npm run ci` | Full local CI gate |

---

## Environment variables

See [`.env.example`](.env.example).

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_APP_URL` | Recommended | Canonical / OG / sitemap base |
| `DATABASE_URL` | Optional | Future Prisma Postgres |
| `VERCEL_TOKEN` / `ORG_ID` / `PROJECT_ID` | GitHub Secrets | Actions deploy |

---

## Deployment

### Option A — Vercel GitHub Integration (recommended)

1. Import [lokeshreddygoli/careerflow-ai](https://github.com/lokeshreddygoli/careerflow-ai) on [vercel.com/new](https://vercel.com/new)
2. Set `NEXT_PUBLIC_APP_URL=https://careerflow-ai.vercel.app`
3. Deploy — previews on every PR

### Option B — GitHub Actions + Vercel CLI

1. Add secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
2. Push to `main` → CI runs → Deploy workflow ships production

Details: [docs/Deployment.md](docs/Deployment.md)

---

## CI/CD

```
push / PR ──► CI (type-check · lint · test · build)
main green ──► Deploy workflow (Vercel CLI --prod)
```

- Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)
- Deploy: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

---

## AI Resume Match

Client-side keyword intelligence (no external LLM) — privacy-friendly and demos reliably in interviews.

Deep dive: [docs/AI-Matching.md](docs/AI-Matching.md)

---

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md). By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Security

See [SECURITY.md](SECURITY.md) for responsible disclosure.

---

## License

MIT © [Lokesh Reddy](https://github.com/lokeshreddygoli)

---

## Author

**Lokesh Reddy** · Software Engineer

- GitHub: [@lokeshreddygoli](https://github.com/lokeshreddygoli)
- Portfolio product: [CareerFlow AI](https://github.com/lokeshreddygoli/careerflow-ai)
- Email: lokeshreddygoli2005@gmail.com

Built as a **portfolio centerpiece** for software engineering interviews at top product companies.
