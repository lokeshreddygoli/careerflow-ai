# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| main    | ✅        |

## Reporting a vulnerability

Please **do not** open a public issue for security vulnerabilities.

Contact the maintainer **Lokesh Reddy**:

- Email: **lokeshreddygoli2005@gmail.com**
- GitHub: [@lokeshreddygoli](https://github.com/lokeshreddygoli)
- Prefer GitHub Security Advisories on [lokeshreddygoli/careerflow-ai](https://github.com/lokeshreddygoli/careerflow-ai)

Include: description, impact, steps to reproduce, suggested fix if any.

We aim to acknowledge reports within **72 hours**.

## Scope notes (demo product)

CareerFlow AI currently uses **mock data** and **client-side localStorage**.
Resume matching runs in the browser. When connecting a real API or database:

- Validate and sanitize all inputs (Zod already used on forms)
- Never trust client-provided IDs without authorization checks
- Use HTTPS only; set secure cookie flags for auth sessions
- Keep dependencies updated via Dependabot / Renovate

## Safe practices in this repo

- Form validation with Zod + React Hook Form
- No `dangerouslySetInnerHTML` except controlled JSON-LD
- localStorage keys namespaced; parse failures handled safely
- Environment secrets documented in `.env.example` only
