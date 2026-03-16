# UI Component Authoring Patterns

## General Conventions

### Component Scope
- Only **small, generic, reusable** components live in `src/components/ui/`.
- Screen-specific components (navbar, leaderboard-row, analysis-card, score-ring) should be built inline in the screen itself or in `src/app/<route>/_components/`.
- If a component is not easily reusable across different contexts, it does not belong in `ui/`.

### AGENTS.md Files
- Always named in **UPPERCASE**: `AGENTS.md`, never `agents.md`.

### Fonts
- Use only Tailwind utility classes: `font-mono` and `font-sans`.
- **Never** use classes like `font-primary`, `font-secondary`, or custom names.
- `font-mono` = JetBrains Mono (loaded via `next/font/google`).
- `font-sans` = system font stack (system-ui).

### Colors and Theme
- All color and typography tokens are defined in `globals.css` via `@theme`.
- **Never** use hardcoded Tailwind colors (e.g., `text-zinc-500`, `bg-emerald-500`).
- **Always** use the semantic tokens defined in the theme.
- Tokens generate Tailwind utility classes automatically (e.g., `--color-accent-green` -> `bg-accent-green`, `text-accent-green`).

#### Available Tokens

| Token | Tailwind Class | Value | Usage |
|---|---|---|---|
| `--color-page` | `bg-page` | `#0A0A0A` | Page background |
| `--color-surface` | `bg-surface` | `#111111` | Elevated surfaces (headers, cards) |
| `--color-elevated` | `bg-elevated` | `#0F0F0F` | Recessed area backgrounds |
| `--color-text-primary` | `text-text-primary` | `#FAFAFA` | Primary text |
| `--color-text-secondary` | `text-text-secondary` | `#6B7280` | Secondary text, labels |
| `--color-text-tertiary` | `text-text-tertiary` | `#4B5563` | Tertiary text, placeholders |
| `--color-text-hover` | `text-text-hover` | `#D4D4D8` | Hover text |
| `--color-text-on-accent` | `text-text-on-accent` | `#09090B` | Text on accent backgrounds |
| `--color-border-primary` | `border-border-primary` | `#2A2A2A` | Default border |
| `--color-border-hover` | `border-border-hover` | `#3F3F46` | Hover border |
| `--color-accent-green` | `bg-accent-green`, `text-accent-green` | `#10B981` | Primary/accent color |
| `--color-accent-green-hover` | `bg-accent-green-hover` | `#34D399` | Accent hover |
| `--color-accent-red` | `bg-accent-red`, `text-accent-red` | `#EF4444` | Error/critical |
| `--color-accent-amber` | `bg-accent-amber`, `text-accent-amber` | `#F59E0B` | Warning |
| `--color-toggle-track` | `bg-toggle-track` | `#27272A` | Toggle track (off state) |
| `--color-toggle-thumb` | `bg-toggle-thumb` | `#6B7280` | Toggle thumb (off state) |
| `--color-diff-removed` | `bg-diff-removed` | `#1A0A0A` | Removed line background (diff) |
| `--color-diff-added` | `bg-diff-added` | `#0A1A0F` | Added line background (diff) |
| `--font-size-caption` | `text-caption` | `0.75rem` | Label and caption size (12px) |
| `--font-size-body` | `text-body` | `0.8125rem` | Body text size (13px) |

#### Example

```tsx
// Correct — using semantic tokens
"bg-accent-green text-text-on-accent"
"border border-border-primary text-text-primary"
"text-caption text-text-secondary"

// Wrong — hardcoded Tailwind colors
"bg-emerald-500 text-zinc-950"
"border border-zinc-800 text-zinc-50"
"text-xs text-zinc-500"
```

## File Structure — Components with tailwind-variants

Each component should follow this structure:

```tsx
import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const componentVariants = tv({
  base: [...],
  variants: { ... },
  defaultVariants: { ... },
});

type ComponentVariants = VariantProps<typeof componentVariants>;

type ComponentProps = ComponentProps<"element"> & ComponentVariants & {
  // custom props here
};

const Component = forwardRef<HTMLElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <element
        ref={ref}
        className={componentVariants({ variant, size, className })}
        {...props}
      />
    );
  },
);

Component.displayName = "Component";

export { Component, type ComponentProps, componentVariants };
```

## File Structure — Behavioral Components (Base UI)

For components with interactive behavior (toggle, dialog, etc), use `@base-ui/react` primitives:

```tsx
"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const toggleVariants = tv({
  slots: {
    root: ["...", "data-[checked]:bg-accent-green"],
    thumb: ["...", "data-[checked]:translate-x-[21px]"],
  },
});

// Use Base UI data attributes for states: data-[checked], data-[disabled], data-[pressed]
// Never manage visual state manually when the primitive already exposes data attributes
```

Rules for Base UI:
- Import from the specific path: `@base-ui/react/switch`, `@base-ui/react/toggle`, etc.
- Style states via Tailwind **data attributes**: `data-[checked]:`, `data-[pressed]:`, `data-[disabled]:`.
- Mark with `"use client"` — behavioral components are client components.

## File Structure — Server Components (e.g., CodeBlock)

For components that only need to render on the server (no interactivity):

```tsx
import type { BundledLanguage } from "shiki";
import { codeToHtml } from "shiki";

type CodeBlockProps = {
  code: string;
  lang: BundledLanguage;
  className?: string;
};

async function CodeBlock({ code, lang, className }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: "vesper",
  });

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
```

Rules for Server Components:
- **Do not** use `"use client"`, `forwardRef`, `useState`, `useEffect`.
- Can be `async` (e.g., CodeBlock awaits shiki).
- **Do not** use `tv()` with slots if there are no variants — direct classes are sufficient.
- For syntax highlighting, use **shiki** with the `vesper` theme.

## Rules

### Exports
- Always use **named exports**. Never use `export default`.
- **Exception**: `page.tsx` and `layout.tsx` files in Next.js App Router **must** use `export default`.
- Export: the component, the props type, and the variants function.

### Props and Typing
- Use `ComponentProps<"element">` from React to inherit native HTML element props.
- Use `VariantProps<typeof variants>` from `tailwind-variants` to automatically type variants.
- Always use `forwardRef` to allow external refs (except server components).
- Define `displayName` after `forwardRef`.

### Styling with tailwind-variants
- Use `tv()` from `tailwind-variants` to define variants.
- **Do not use `tailwind-merge` (`twMerge`) directly.** `tailwind-variants` resolves class conflicts internally. Just pass `className` as a property in the variants function call:

```tsx
// Correct
className={buttonVariants({ variant, size, className })}

// Wrong — redundant
className={twMerge(buttonVariants({ variant, size }), className)}
```

- Use arrays to group related classes in `base` and variants:

```tsx
const button = tv({
  base: [
    "inline-flex items-center justify-center font-mono", // layout + font
    "cursor-pointer transition-colors",                   // interaction
    "disabled:pointer-events-none disabled:opacity-50",   // states
  ],
  variants: {
    variant: {
      primary: [
        "bg-accent-green text-text-on-accent",  // colors
        "text-body font-medium",                 // typography
        "hover:bg-accent-green-hover",           // hover
      ],
    },
  },
});
```

### Dependencies
- `tailwind-variants` — variants and class merging.
- `@base-ui/react` — behavioral primitives (switch, toggle, dialog, etc).
- `shiki` — server-side syntax highlighting with the `vesper` theme.
- **Do not** add `tailwind-merge` as a direct dependency in components.

### Naming Conventions
- File: `kebab-case.tsx` (e.g., `button.tsx`, `code-block.tsx`).
- Component: `PascalCase` (e.g., `Button`, `CodeBlock`).
- Variants: `camelCase` + `Variants` suffix (e.g., `buttonVariants`, `codeBlockVariants`).
- Props type: `PascalCase` + `Props` suffix (e.g., `ButtonProps`, `CodeBlockProps`).

## Available Components

| Component | File | Type | Description |
|---|---|---|---|
| Button | `button.tsx` | Client (tv) | Button with primary/secondary/ghost variants and sm/md/lg sizes |
| Toggle | `toggle.tsx` | Client (Base UI) | On/off toggle using `@base-ui/react/switch`, with optional label |
| Badge | `badge.tsx` | Client (tv) | Indicator with colored dot: critical/warning/good |
| CodeBlock | `code-block.tsx` | Server (async) | Syntax highlighting via shiki with the vesper theme |
| CodeWindow | `code-window.tsx` | Client (tv) | Decorative wrapper with traffic lights and filename, composes with CodeBlock |
| Card | `card.tsx` | Client (tv) | Container with border, padding 20, gap 12, vertical layout |
| DiffLine | `diff-line.tsx` | Client (tv) | Diff line with removed/added/context variants, prefix, and code |
| TableRow | `table-row.tsx` | Client (tv) | Table row with bottom border, gap 24. Also exports TableCell |
