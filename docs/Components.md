# Components

## UI primitives (`src/components/ui`)

| Component | Role |
|-----------|------|
| `Button` | CVA variants: default, outline, ghost, accent, success |
| `Input` / `Textarea` / `Select` | Form controls with focus rings |
| `Badge` | Status / remote / skill chips |
| `Card` | Content containers for interactive sections |
| `Tabs` | Accessible tablist for job detail |
| `Skeleton` | Loading placeholders |
| `EmptyState` | Friendly empty illustrations |
| `CircularProgress` | Animated match score ring |
| `Avatar` / `CompanyLogo` | Initials-based brand marks |

## Layout (`src/components/layout`)

- `SiteShell` — theme provider, navbar, footer, toaster, command palette
- `Navbar` — sticky glassmorphism, scroll hide/show, mobile drawer
- `Footer` — multi-column links
- `CommandPalette` — ⌘/Ctrl+K global search (cmdk)
- `ThemeToggle` — light/dark with hydration-safe render
- `SkipLink` — accessibility skip to main content
- `ProgressBar` — route-change progress indicator

## Domain

- **home/** — landing sections (hero, marquee, featured, categories, …)
- **jobs/** — cards, explorer, detail view, post form
- **companies/** — company cards
- **ai/** — resume match experience
- **shared/** — salary chart, career tips

## Guidelines

1. Prefer composition over prop sprawl.
2. Keep motion intentional (Framer Motion) — respect `prefers-reduced-motion` where practical.
3. Cards are for interactive surfaces (job/company), not decorative chrome.
4. Export one primary component per file; co-locate skeletons when useful.
