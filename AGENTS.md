# Dev Roast — Project Agent Guidelines

## What is this project?

Dev Roast is a Next.js web app where users paste code and get a brutally honest AI-generated roast with a score (0–10), analysis, suggested fixes (diff), and a public shame leaderboard.

## Tech Stack

| Tool | Version | Notes |
|---|---|---|
| Next.js | 16.1.6 | App Router, `src/` dir, Turbopack |
| React | 19 | Server + Client components |
| TypeScript | 5 | Strict mode |
| Tailwind CSS | 4 | Tokens via `@theme` in `globals.css` |
| tailwind-variants | 3 | Class variants + merging (`tv()`) |
| @base-ui/react | 1.3 | Headless UI primitives |
| shiki | 4 | Server-side syntax highlighting, theme `vesper` |
| Biome | 2 | Linting + formatting (not ESLint/Prettier) |
| pnpm | — | Only package manager. Never use npm/yarn/bun |

## Global Rules

### Exports
- Always **named exports**. Never `export default`.
- **Exception**: `page.tsx` and `layout.tsx` must use `export default` (Next.js requirement).

### Styling
- Never use hardcoded Tailwind palette colors (`text-zinc-500`, `bg-emerald-500`).
- Always use semantic theme tokens (`text-text-secondary`, `bg-accent-green`).
- All tokens are defined in `src/app/globals.css` under `@theme`.
- Use `tv()` from `tailwind-variants` for variants and class merging. Never import or use `tailwind-merge` directly.

### Fonts
- `font-mono` — JetBrains Mono (loaded via `next/font/google`).
- `font-sans` — system font stack.
- Never use custom font classes like `font-primary` or `font-secondary`.

### Linting
- Run `pnpm lint:fix` before committing.
- Biome config lives in `biome.json`. Do not add ESLint or Prettier.

### Comments in JSX
- `//` inside JSX triggers Biome's `noCommentText` rule. Use `{"// "}` instead.

## Component Placement

| Type | Location |
|---|---|
| Small, generic, reusable | `src/components/ui/` |
| Screen-specific | Inline in `src/app/<route>/page.tsx` or `src/app/<route>/_components/` |

See `src/components/ui/AGENTS.md` for detailed component authoring patterns.

## Key File Locations

```
src/
  app/
    globals.css          # @theme — all design tokens live here
    layout.tsx           # Root layout, fonts, shared nav
    page.tsx             # Homepage
    _actions-bar.tsx     # Client component for the code submit bar
    api/og/route.tsx     # OG image (edge runtime, next/og)
    components/page.tsx  # UI component showcase / dev reference
  components/
    ui/                  # Reusable UI primitives (see ui/AGENTS.md)
```
