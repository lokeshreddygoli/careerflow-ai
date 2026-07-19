# Contributing to CareerFlow AI

Thanks for your interest in contributing. Maintained by **Lokesh Reddy** ([@lokeshreddygoli](https://github.com/lokeshreddygoli)).

## Quick start

```bash
git clone https://github.com/lokeshreddygoli/careerflow-ai.git
cd careerflow-ai
npm ci
npm run dev
```

## Development workflow

1. Create a branch: `git checkout -b feat/short-description`
2. Make focused changes (one concern per PR)
3. Run quality gates:

```bash
npm run type-check
npm run lint
npm run test
npm run build
```

4. Commit with [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add salary filter preset
fix: correct dark mode contrast on badges
docs: expand deployment guide
test: cover AI match scoring edge cases
chore: bump eslint config
```

5. Open a PR against [lokeshreddygoli/careerflow-ai](https://github.com/lokeshreddygoli/careerflow-ai)

## Code standards

- TypeScript strict mode — no `any` unless justified
- Prefer Server Components; mark `"use client"` only when required
- Reuse components from `src/components/ui` and domain folders
- Keep accessibility in mind (labels, focus rings, keyboard paths)
- Do not commit secrets (`.env`, tokens, keys)

## Need help?

Open an issue: https://github.com/lokeshreddygoli/careerflow-ai/issues  
Or email: lokeshreddygoli2005@gmail.com
