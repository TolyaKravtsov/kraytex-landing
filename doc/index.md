# Documentation Index

This is a single-page marketing site for KRAYTEX, built with Next.js 16, React 19, Tailwind v4, and TypeScript.

## Documents

- [business.md](business.md) — what KRAYTEX is, its capabilities, industries, metrics, and contact details
- [tech-rules.md](tech-rules.md) — coding conventions that must be followed in this repo

## Maintenance rules

- **When product scope changes** (new features, dropped features, role changes) → update `business.md`.
- **When the codebase structure changes** (new route groups, new lib modules, new integrations) → update `architecture.md`.
- **When tooling or conventions change** (new linter rule, new dep policy, new script) → update `tech-rules.md`.
- **When a new file is added to `doc/`** → add a row to the table above.
- Keep every file under 100 lines at the doc folder. Prefer replacing stale content over appending.
