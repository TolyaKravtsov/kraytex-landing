# kraytex-landing — SEO Rules

SEO is the primary deliverable of this site; every rule is mandatory. Read when touching `app/[locale]/`, `lib/metadata.ts`, `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`.

- Use `generateMetadata` (not static `metadata`) in `app/[locale]/layout.tsx` so metadata resolves per locale.
- `alternates.canonical` is `${SITE_URL}/${locale}` — never the bare domain for locale routes.
- `alternates.languages` lists every locale from `routing.locales` plus `"x-default": SITE_URL`.
- `openGraph.locale` uses the `OG_LOCALE` map (`"en_US"`, `"de_DE"`, `"uk_UA"`, …).
- `openGraph.alternateLocale` lists all locales except the current one.
- A new page route is not done until `generateMetadata` carries canonical and hreflang.
