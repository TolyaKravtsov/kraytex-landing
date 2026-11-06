# kraytex-landing — Architecture

Single-page marketing site for KRAYTEX, localized in six languages.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 + React Compiler |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4, `tw-animate-css`, `motion` for animation |
| UI | shadcn (`@base-ui/react`, `class-variance-authority`, `lucide-react`, `react-icons`) |
| i18n | `next-intl`, locales `en de ru pl uk es` |
| Forms | `react-hook-form` + `zod` |
| Email | `resend` (route under `app/api/`) |
| Tooling | ESLint 9, Prettier + `prettier-plugin-tailwindcss` |

Versions: `package.json`.

## Layout

| Path | Contents |
|---|---|
| `app/[locale]/` | `layout.tsx` (per-locale metadata) and `page.tsx` (the single page) |
| `app/` | `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`, `api/` |
| `components/landing/` | Page sections; `components/ui/` shadcn primitives |
| `components/` | Animated text: `RotatingText*`, `TrueFocus` |
| `lib/` | `metadata.ts`, `navigation.ts`, `utils.ts` |
| `i18n/` | `routing.ts`, `request.ts` |
| `messages/` | One JSON per locale |
| `public/` | Icons, `logo.svg`, `llms.txt`, `site.webmanifest` |
| `proxy.ts` | Locale routing middleware |
