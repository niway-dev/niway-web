---
title: Home
description: The niway.dev landing page — handmade paper shell, Rakoi comparison stage, layers, process, lab, about and contact.
lastVerified: 2026-12-28
paths:
  - apps/web/src/routes/index.tsx
  - apps/web/src/routes/__root.tsx
  - apps/web/src/components/home
  - apps/web/src/components/logo.tsx
  - apps/web/src/components/language-switcher.tsx
  - apps/web/src/index.css
  - apps/web/vitest.config.ts
  - packages/web-ui/src/styles.css
  - packages/web-ui/src/components/button.tsx
  - packages/i18n/messages
  - apps/web/public/fonts
  - apps/web/public/og-image.png
  - apps/web/public/site.webmanifest
---

## What it does

`/` is the landing page for Niway: a grey desk with dotted paper sheets, Excalifont
headings, tactile buttons, a Rakoi comparison stage that stacks pencil sketch, teal
wireframe and dark product, a layer stack, the process, our own lab products, about
and a contact sheet. It renders in Spanish and English from the same URL, chosen by
the existing locale cookie (or the request's `Accept-Language`, defaulting to `en`).
Everything visible is in the server HTML, and the page is composed from one file per
section under `apps/web/src/components/home/`.

## How it works

- `routes/index.tsx` only composes sections and defines `head`, reading the locale
  from its loader and the copy from the `meta` namespace.
- The root route resolves the locale server-side, preloads `/fonts/excalifont.woff2`
  with `crossOrigin="anonymous"`, and loads Geist / Geist Mono from Google Fonts.
- `packages/web-ui/src/styles.css` holds the desk tokens (`#E6E6E6` background,
  `#1E1E1E` foreground, `#55555A` muted), the font stacks and the 400 heading weight.
- `apps/web/src/index.css` defines the named paper, slab, dark-slab and tear styles,
  plus the layer lift transition disabled under `prefers-reduced-motion`.
- Section anchors: `#inicio`, `#capas`, `#proceso`, `#lab`, `#nosotros`, `#ways`,
  `#contacto`. The header is sticky and the locale switch reuses
  `language-switcher.tsx`'s cookie + `router.invalidate()` flow.
- Lab rows are links. Rakoi scrolls to `#rakoi` with an up arrow; external products
  open in a new tab. The layer stack is decorative; hovering, focusing or tapping a
  row lifts its slab, and the highlight clears when the mouse leaves the row or focus
  leaves the list.
- The hero stage (`components/home/stage/`) renders one 1200×700 SVG per layer with
  labels and role descriptions from the `stage` catalog namespace. Server HTML is the
  33/67 split with knobs centered at every knob width and range inputs defaulting to
  33 and 67. After hydration it starts at full sketch and glides to 33/67 once;
  reduced motion stays at 33/67. Tabs glide to one full layer and "Compare views"
  returns to 33/67.
- Divider geometry is written to the DOM through refs so dragging does not re-render
  the SVGs; React state holds only the selected view. `stage-math.ts` holds the pure
  clamp, snap, knob-placement and view rules, covered by Vitest tests.
- The stage accepts mouse, touch and keyboard. Drags start after 6px of movement,
  pointer cancellation restores the pre-drag positions, and only the primary button
  starts a drag. `touch-action: pan-y` keeps vertical swipes scrolling the page. At
  820px and below the stage is 4:5.

## Decisions

- **The page is exactly the design; FAQ, stack table, architecture gallery/diagram,
  "why" and "what we do" were removed with their messages and assets.** Why: the
  design is a complete page and covers that content more briefly. _Rejected:_ keeping
  the old sections alongside the new design. _Reopen when:_ visitors keep asking what
  the FAQ answered.
- **The lead form stays behind the `contactForm` flag; while it is off the contact
  sheet shows the email button and address.** Why: the Neon `leads` table and Resend
  key are not provisioned, and a dead form loses leads. _Rejected:_ shipping the form
  live before the backend exists. _Reopen when:_ the table and secrets exist.
- **Planned, not yet implemented: the form will ask only for email, idea and sketch,
  and `leads` will drop name, company, type, timeline and budget.** Why: the design
  asks for these only, and the table was never created so there is nothing to migrate.
  The current `ContactForm` and schema are unchanged on this branch; the form rewrite
  and table trim land in step 3. _Rejected:_ keeping the old nine-field form.
  _Reopen when:_ triage by email proves too slow.
- **The founder portrait frame is not rendered until there is a picture.** Why: the
  design holds a placeholder ("Foto o dibujo de Cristian") that must not reach
  production. _Rejected:_ shipping the placeholder frame. _Reopen when:_ the owner
  supplies the picture.
- **Locale stays cookie-based at one URL.** Why: existing behaviour; the design's two
  HTML files are artboards, not routes. _Rejected:_ locale-prefixed URLs (`/es`,
  `/en`) for SEO. _Reopen when:_ SEO needs separate URLs.

## Modes & flags

- `features.contactForm` (`apps/web/src/features.ts`) is `false`: the contact sheet
  renders the mailto button (`accent` variant) and `contact@niway.dev`. When flipped
  on, the same sheet renders the existing `<ContactForm />` unchanged.
- The Rakoi comparison stage has no feature flag. The sketchpad form is still
  planned and arrives in follow-up work on this feature.
- The about section has no portrait frame while the picture is missing.

## Gotchas

- Excalifont ships one weight (400). Do not add `font-bold` to headings: the browser
  synthesizes bold and it looks wrong.
- Preload `/fonts/excalifont.woff2` with `crossOrigin="anonymous"`, otherwise the
  browser downloads the font twice.
- The page wrapper uses `overflow-x-clip`, never `overflow-hidden`: `hidden` makes
  the wrapper a scroll container and breaks the sticky header (and the stage
  overhang planned for the hero).
- Layer highlight clears on pointer leave only for `pointerType === "mouse"`;
  touch devices emulate mouse events and would drop the lifted slab immediately.
- Stage inputs use React `onChange` only (not `onInput` as well), and key presses
  cancel both the intro timer and the animation frame. A drag that ends on a full
  layer selects that view; a cancelled pointer restores the positions from before
  the drag.
