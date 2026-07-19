# Folder Structure

```
careerflow-ai/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Lint, typecheck, test, build
│   │   └── deploy.yml          # Vercel CLI deploy after CI
│   ├── ISSUE_TEMPLATE/         # Bug, feature, question
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── CODEOWNERS
│   ├── dependabot.yml
│   ├── renovate.json
│   └── FUNDING.yml
├── docs/
│   ├── Architecture.md
│   ├── Components.md
│   ├── AI-Matching.md
│   ├── Deployment.md
│   └── FolderStructure.md
├── e2e/                        # Playwright end-to-end tests
├── prisma/
│   └── schema.prisma           # Schema only (Postgres-ready)
├── public/
│   ├── manifest.webmanifest
│   └── og/                     # Open Graph assets
├── src/
│   ├── app/                    # Next.js App Router routes
│   ├── components/
│   │   ├── ai/
│   │   ├── companies/
│   │   ├── home/
│   │   ├── jobs/
│   │   ├── layout/
│   │   ├── providers/
│   │   ├── shared/
│   │   └── ui/
│   ├── data/                   # Mock JSON-like TypeScript data
│   ├── hooks/
│   ├── lib/                    # utils, match-engine, validations
│   ├── test/                   # Vitest setup
│   └── types/
├── .editorconfig
├── .env.example
├── .prettierrc.json
├── commitlint.config.cjs
├── playwright.config.ts
├── vitest.config.ts
├── next.config.ts
├── package.json
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

## Why this layout

- **`app/`** owns routes and SEO metadata
- **`components/`** separates UI primitives from product domains
- **`lib/`** holds pure logic (easy to unit test)
- **`data/`** isolates mock content from UI
- **`docs/`** makes the repo recruiter- and teammate-friendly
- **`.github/`** signals professional engineering practices
