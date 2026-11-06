# kraytex-landing — Documentation Index

Single-page marketing site for KRAYTEX. The tulip product is documented in `../../docs/business-context.md`; here it appears only as a pilot case study.

Path-scoped rules in the workspace `.claude/rules/` load the right doc when you touch a file. Open anything else only when the task needs it.

## Docs

| File | Read when… |
|---|---|
| [business.md](business.md) | What KRAYTEX is: capabilities, industries, metrics, contacts |
| [marketing.md](marketing.md) | Channels, audiences, messaging, next actions |
| [architecture.md](architecture.md) | Stack, libraries, folder layout |
| [tech-rules.md](tech-rules.md) | Writing any `.ts` / `.tsx`: naming, imports, comments |
| [rules-ui.md](rules-ui.md) | Components, Tailwind, forms, i18n, rendering |
| [seo.md](seo.md) | Metadata, canonical, hreflang, OG, sitemap |
| [deployment.md](deployment.md) | Vercel, domain, DNS |

## Maintenance

- Scope change → `business.md`. Structure or dependency change → `architecture.md`.
- Convention change → `tech-rules.md` or the area file.
- Every file here has a row in the table. ≤100 lines each; replace stale text instead of appending.
