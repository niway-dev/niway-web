# @niway-web/web-ui

Shared UI primitives and design tokens for the `niway-web` monorepo, built on Base UI and Tailwind CSS v4.

## Exports

- Components: `Button`, `buttonVariants`, `Input`, `Label`, `Textarea`
- Utilities: `cn`
- Stylesheet: `@niway-web/web-ui/styles.css` (theme tokens, `@source` directives, and base rules)

## Installation

This package is part of the monorepo workspace. Install dependencies from the repository root:

```bash
bun install
```

## Development

Build the library:

```bash
bun run build
```

Watch mode for development:

```bash
bun run build:watch
```

Type-check:

```bash
bun run check-types
```

### Adding Components with shadcn/ui

```bash
cd packages/web-ui
bunx shadcn@latest add button
```

Components live in `src/components/` and are re-exported from `src/index.ts`. Keep only components used by apps in the monorepo.

`styles.css` does not import `tw-animate-css` or `shadcn/tailwind.css`. If a new component uses their animations or variants (`animate-in`, `accordion-down`, `data-open:`, `data-checked:`), add the dependency and the import back; if it uses icons, add `lucide-react`.

## Usage

### Import Components

```tsx
import { Button, buttonVariants, cn, Input, Label, Textarea } from "@niway-web/web-ui";
```

### Import Styles

Import the stylesheet once in your app's CSS entry file (compiled by the consuming app's Tailwind CSS v4 build):

```css
@import "@niway-web/web-ui/styles.css";
```

## Build Output

- `dist/index.es.js` — Bundled ES module (with source map)
- `dist/index.d.ts` — TypeScript declarations
- `src/styles.css` — Raw Tailwind CSS v4 entry exported as `@niway-web/web-ui/styles.css`
