# kraytex-landing — UI Rules

Components, styling, forms, i18n, rendering. Read when touching `components/`, `app/`, `messages/`.

## Styling

Tailwind utilities for all styling. No CSS files or CSS modules; use a `.css` file only when Tailwind cannot express it (e.g. a complex keyframe animation). Existing exceptions: `RotatingText.css`, `TrueFocus.css`.

## React

No `useMemo`, `useCallback`, `memo` — React Compiler handles memoization.

## Forms

`react-hook-form`; validate with a Zod schema via the `resolver`, no inline validation. Keep `useForm` in the form component.

## i18n

User-visible strings go in `messages/<locale>.json` via `next-intl`; no hardcoded UI strings. Locales: `en`, `de`, `ru`, `pl`, `uk`, `es` (`i18n/routing.ts`).

## Streaming and loading

- `loading.tsx` per route segment; `<Suspense>` around async components with layout-matching skeletons.
- Consumers of runtime APIs (`cookies()`, `headers()`, `searchParams`) go inside `<Suspense>` to keep a static shell.

## Server / client boundary

- Push `"use client"` to leaf components; never on a layout or page unless unavoidable.
- Server-only modules use `import 'server-only'`; props crossing the boundary must be serializable.
- Wrap third-party client components in a thin `"use client"` re-export.

## Next.js built-ins

`<Link>` for internal links, `next/image` for images, `next/font` for fonts, `next/script` with `strategy="lazyOnload"` for third-party scripts.
