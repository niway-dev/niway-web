# @niway-web/web-ui

Shared UI component library for the `niway-web` monorepo, built on Base UI and Tailwind CSS v4.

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

Components live in `src/components/` and are re-exported from `src/index.ts`.

## Usage

### Import Components

```tsx
import { Button, Input, Textarea } from "@niway-web/web-ui";
```

### Import Styles

```css
@import "@niway-web/web-ui/styles.css";
```

## Build Output

- `dist/index.es.js` — Bundled ES module
- `dist/index.d.ts` — TypeScript declarations
- `dist/index.css` — Compiled Tailwind CSS
- Source maps are included for debugging
