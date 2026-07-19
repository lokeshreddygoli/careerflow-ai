# Architecture

## Overview

CareerFlow AI is a Next.js 15 App Router application that presents a production-style
job board with client-side AI resume matching (keyword intelligence — no external LLM).

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                             │
│  Theme · Command Palette · localStorage · PDF extract   │
└───────────────────────────┬─────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────┐
│                 Next.js App Router                       │
│  Server Components (pages, SEO, static data)             │
│  Client Components (interactive UI, forms, animations)   │
└───────────────────────────┬─────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────┐
│  Domain layer                                            │
│  data/ (mock jobs & companies) · lib/ (match, validate)  │
│  types/ · hooks/ (saved, compare, recently viewed)       │
└───────────────────────────┬─────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────┐
│  Future: Prisma + PostgreSQL (schema ready)              │
└─────────────────────────────────────────────────────────┘
```

## Design principles

1. **Server by default** — pages fetch mock data on the server; client boundaries are intentional.
2. **Typed everywhere** — shared `types/` and Zod schemas for forms.
3. **Composable UI** — `components/ui` primitives + domain components (`jobs`, `home`, `ai`).
4. **Progressive enhancement** — core routes work without JS; interactivity layers on top.
5. **Deploy simplicity** — static-friendly mock data; Vercel-ready with zero DB required.

## Routing map

| Route | Purpose |
|-------|---------|
| `/` | Marketing landing |
| `/jobs` | Search + filters |
| `/jobs/[id]` | Job detail + JSON-LD |
| `/companies` | Company grid |
| `/companies/[slug]` | Company profile |
| `/post-job` | Employer form |
| `/saved` | Bookmarks (localStorage) |
| `/ai-match` | Resume matching showcase |
| `/compare` | Side-by-side compare |
| `/about` | Product story |

## State strategy

| Concern | Storage |
|---------|---------|
| Theme | `next-themes` (localStorage) |
| Saved jobs | `careerflow-saved-jobs` |
| Recently viewed | `careerflow-recently-viewed` |
| Compare list | `careerflow-compare-jobs` |
| Resume text | Component state only |

## Rendering strategy

- **SSG** for job and company detail pages (`generateStaticParams`)
- **Client** for filters, forms, command palette, theme, AI match
- **Dynamic import** for heavy libs (pdfjs, recharts where used)

See also: [AI-Matching.md](./AI-Matching.md), [Deployment.md](./Deployment.md).
