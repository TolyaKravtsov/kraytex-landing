# Tech Rules & Conventions

## General

- No `console.log` in committed code
- **One component per file** — a file must export exactly one React component. Sub-components that cannot stand alone must be extracted into their own `PascalCase.tsx` file.
- **Component files must not exceed 150 lines** — if a file grows past this, split components into separate files.
- `.tsx` for React components, `.ts` for pure logic
- Named exports preferred over default exports

## React

- No `useMemo`, `useCallback`, or `memo` — React Compiler handles memoization automatically.

## Imports

- Cross-feature imports use `@/` path aliases.
- Same-feature imports use relative paths.
- No barrel files (`index.ts` re-exports). No `export * from`.
- Keep imports explicit and local to the file that uses them.

## Data Fetching

Use **React Query** + **axios** for all client-side server-state fetching. One hook per file inside the feature's `queries/` folder.

- All query key constants live in `lib/queryKeys.ts` — one central file, no per-feature `queryKeys.ts` files.
- Always use a constant from `lib/queryKeys.ts` as the first `queryKey` element — never an inline string.
- The `fetch*` function lives in the same file as the hook, not a separate service layer.
- Re-export the API response type from the hook file so consumers import from one place.

## Forms

Use **react-hook-form** for all forms.

- Validate with a schema (Zod) passed to the `resolver` — no inline validation logic.
- Keep `useForm` in the form component; don't lift controller state up.

## TypeScript

- Never cast to `any`.
- Extend exported types when wrapping HeroUI components.
- All variables, parameters, and identifiers must use full descriptive names. Single-letter or abbreviated names (e.g. `r`, `e`, `res`, `val`) are forbidden.

## i18n

All user-visible strings go in `messages/en.json` and accessed via `next-intl`. No hardcoded UI strings.

## SEO

SEO is the primary deliverable for this site — all rules here are mandatory.

- Use `generateMetadata` (not static `metadata`) in `app/[locale]/layout.tsx` so metadata resolves per locale.
- `alternates.canonical` must be `${SITE_URL}/${locale}` — never the bare domain for locale routes.
- `alternates.languages` must list every locale from `routing.locales` plus `"x-default": SITE_URL`.
- `openGraph.locale` must use the `OG_LOCALE` map (`"en_US"`, `"de_DE"`, `"uk_UA"`, etc.).
- `openGraph.alternateLocale` must list all locales except the current one.
- Never add a new page route without wiring `generateMetadata` with canonical + hreflang.

## Styling

Use **Tailwind** utility classes for all styling. Do not create CSS files or use CSS modules — reach for a `.css` file only when something is impossible in Tailwind (e.g. a complex keyframe animation that cannot be expressed with Tailwind utilities).

## Comments

Default: no comments. Add one only when the **why** is non-obvious (hidden constraint, workaround, subtle invariant). Never describe what the code does.

## Naming Conventions

| Type            | Convention        |
| --------------- | ----------------- |
| Components      | `PascalCase.tsx`  |
| Hooks / queries | `useCamelCase.ts` |
| Utilities       | `camelCase.ts`    |
| Route segments  | `kebab-case/`     |

- **No abbreviated or single-letter names** — every identifier must be fully descriptive.

## Streaming & Loading States

- Add `loading.tsx` at the route-segment level for full-page skeleton during navigation
- Use `<Suspense fallback={<Skeleton />}>` around individual async components for granular streaming
- Runtime APIs (`cookies()`, `headers()`, `searchParams`) opt a route into dynamic rendering — always wrap their consumers in `<Suspense>` to preserve a static shell
- Provide meaningful skeleton fallbacks that match the layout of the streamed content

## Server / Client Boundary

- Push `"use client"` as far down the tree as possible (leaf components) — never mark a layout or page `"use client"` unless unavoidable
- Mark server-only modules with `import 'server-only'`
- Props passed from Server → Client Components must be serializable
- Wrap third-party components that use client APIs in a thin `"use client"` re-export wrapper

## Next.js Built-in Components

- `<Link href="…">` for all internal navigation — never bare `<a>` tags
- `<Image>` (`next/image`) for all `<img>` — required for layout-shift prevention
- `next/font` for all font loading
- `<Script>` (`next/script`) with `strategy="lazyOnload"` for third-party scripts

## Deployment & Infrastructure

- **Hosting**: Vercel (free plan), linked to the GitHub repo via import.
- **Deploy trigger**: push to `main` → Vercel builds and deploys automatically → kraytex.com updates in 1–2 minutes.
- **Domain**: `kraytex.com` registered in Squarespace Domains. DNS managed there — not in Vercel.
- **DNS**: `A @ → 76.76.21.21`; `CNAME www → cname.vercel-dns.com` (set in Squarespace Custom Records).
- **Nameservers**: remain at Squarespace (Third Party). Vercel DNS is not enabled.
- **Do not touch MX records** — Google Workspace email is configured on the domain and must stay independent of site changes.
