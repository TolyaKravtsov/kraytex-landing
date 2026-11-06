# kraytex-landing — Tech Rules

General code rules. UI rules: `rules-ui.md`. SEO: `seo.md`. Full code etalon: the `code-etalon` skill.

## General

- TypeScript strict — never cast to `any`; extend exported types when wrapping UI components.
- `.tsx` for components, `.ts` for pure logic. Named exports over default.
- No `console.log` in committed code.
- **One component per file**; extract sub-components into their own `PascalCase.tsx`.
- **Component files ≤150 lines.**

## Imports

- Cross-feature imports use `@/` aliases; same-feature imports are relative.
- No barrel files (`index.ts` re-exports), no `export * from`.
- Keep imports explicit and local to the file that uses them.

## Naming

| Type | Convention |
|---|---|
| Components | `PascalCase.tsx` |
| Hooks / queries | `useCamelCase.ts` |
| Utilities | `camelCase.ts` |
| Route segments | `kebab-case/` |

- **No abbreviated or single-letter identifiers** (`r`, `e`, `res`, `val` are forbidden); every name is fully descriptive.

## Comments

Default: none. Add one only when the **why** is non-obvious. Never describe what the code does.

## Data fetching

React Query + axios for client-side server state. One hook per file in the feature's `queries/` folder. All query keys are constants in `lib/queryKeys.ts` (one central file). `fetch*` lives in the hook file; re-export the response type from it.
