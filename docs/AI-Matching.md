# AI Resume Matching

## What it is

CareerFlow's **AI Resume Match** is a client-side keyword intelligence engine.
It does **not** call an external LLM. That keeps latency low, privacy high, and
demo reliability perfect for interviews and portfolio reviews.

## Pipeline

```
PDF upload (optional)
    │
    ▼
pdfjs-dist text extraction  ──fail──►  demo resume / pasted text
    │
    ▼
normalize + alias expansion
    │
    ▼
per-job skill matching
    │
    ▼
score + confidence + groupings + recommendations
```

## Scoring model

| Signal | Weight / effect |
|--------|-----------------|
| Skill coverage | Primary (~92% of base) |
| Title keyword overlap | Soft boost (up to +8) |
| Matched / missing lists | Displayed explicitly |
| Confidence | Based on resume length + skill hit density |
| Resume score | Holistic profile quality (structure cues) |
| Compatibility | Alias of job match score for UI clarity |

## Skill aliases

Examples: `k8s` → Kubernetes, `ts` → TypeScript, `next` → Next.js.
See `src/lib/match-engine.ts` for the full map.

## Skill groups

Missing and matched skills are bucketed into:

- Frontend
- Backend
- Cloud / DevOps
- Data / AI
- Other

## Learning suggestions

For each missing skill, the engine suggests a short learning path
(e.g. "Docker → containerize a Next.js app, then push to a registry").

## Privacy

- Resume text stays in browser memory
- Nothing is uploaded to a backend in this demo
- Safe for public demos and interview walkthroughs

## Extending to real AI

When ready for production LLM ranking:

1. Keep keyword pre-filter for speed
2. Call a serverless route with resume + job JD
3. Cache embeddings per job
4. Never log raw resume content without consent
