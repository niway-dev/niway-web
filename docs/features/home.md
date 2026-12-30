---
title: Home
description: The niway.dev landing page — handmade paper shell, Rakoi comparison stage, layers, process, lab, about and lead form.
lastVerified: 2026-12-29
paths:
  - apps/web/src/routes/index.tsx
  - apps/web/src/routes/__root.tsx
  - apps/web/src/router.tsx
  - apps/web/src/router.test.ts
  - apps/web/src/server.ts
  - apps/web/public/_headers
  - apps/web/src/components/home
  - apps/web/src/components/contact-form.tsx
  - apps/web/src/components/logo.tsx
  - apps/web/src/components/language-switcher.tsx
  - apps/web/src/lead.schema.ts
  - apps/web/src/lead.email.ts
  - apps/web/src/lead.schema.test.ts
  - apps/web/src/lead.functions.ts
  - apps/web/wrangler.jsonc
  - apps/web/src/db/schema.ts
  - apps/web/src/features.ts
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

The contact sheet is lead intake, not a waitlist: with `features.contactForm` on it
asks for an email, an idea and an optional sketch drawn on a small canvas. The form
ships behind the flag; while it is off, the sheet shows the email CTA and address
instead.

## How it works

- `src/server.ts` wraps Worker responses with security headers (`X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`, HSTS without `preload`) and
  adds `Vary: Accept-Language, Cookie` on HTML; `public/_headers` applies the same security
  headers to static assets plus `Cache-Control: public, max-age=31536000, immutable` on
  `/assets/*` (hashed names) and one week on `/fonts/*` (stable names).
- `routes/index.tsx` only composes sections and defines `head`, reusing the locale
  from the root route's loader via `parentMatchPromise`, reading the copy from the
  `meta` namespace, and emitting the `Organization` JSON-LD script (scoped to `/` so
  404 pages do not carry it).
- The root route resolves the locale server-side, mounts the document shell and
  `I18nProvider` through `shellComponent` (so default error, not-found and pending
  views stay inside `I18nProvider` even if a loader fails), and preloads the
  self-hosted `/fonts/excalifont.woff2` and `/fonts/geist-latin.woff2` files with
  `crossOrigin="anonymous"`. Geist and Geist Mono are self-hosted under
  `apps/web/public/fonts/` with no Google Fonts requests.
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
- The contact form is loaded with `lazy()` behind `features.contactForm`, so with the
  flag off the form, sketchpad and zod are not in the entry bundle. The flag-off sheet
  keeps the plain email CTA and address with no white column over the dotted paper;
  with the flag on the right-hand column is white as in the design.
- `components/home/sketchpad.tsx` is a canvas with black, pink and teal pens, undo,
  clear/restore and a hint drawn over the empty canvas. Strokes are stored in CSS pixels
  and drawn at device-pixel-ratio scale; a `ResizeObserver` rescales strokes, including
  those kept for restore, when the width changes and repaints when height changes (for
  example when validation errors stretch the row), skipping zero-width measurements. A
  single tap draws a dot so a sketch is never a blank image. `toPng()` exports a white
  background at CSS pixel size; `reset()` clears strokes and the restore buffer. Without
  a 2D context the pad is replaced by the "no pad" message.
- `components/contact-form.tsx` client-validates email shape and that an idea or
  drawing is present in plain TypeScript, using the `SubmitLeadInput` type from
  `lead.schema.ts` and the shared email check in `lead.email.ts`, which mirrors zod's
  `z.email()`. Errors render under their field with `role="alert"` and focus moves
  to the first invalid field. Submitting disables the button; success clears the
  inputs and sketchpad, failure keeps the draft. The hidden `niwayRef` honeypot is
  off-screen, `aria-hidden`, not tabbable and `autocomplete="off"` (named so browser
  autofill does not populate it). Shared `Input` and
  `Textarea` are overridden locally to 42px/white with 16px text on mobile so iOS does
  not zoom on focus.
- `lead.schema.ts` holds the zod schema used by the server and tests: trimmed email
  (max 200), optional trimmed idea (max 4000), optional PNG data URL sketch (max
  500,000 chars, real signature checked), locale, at least one of idea/sketch, and the
  `niwayRef` honeypot.
- `lead.functions.ts` checks the flag, enforces per-IP rate limiting via the
  Cloudflare Workers `LEAD_RATE_LIMITER` binding (`wrangler.jsonc`, 5 requests per
  60s per location, responding 429 with `Retry-After: 60` and logging without
  personal data), logs a warning without personal data and returns success without
  storing or emailing when the honeypot is filled, inserts explicit columns
  (`niwayRef` never reaches the table, empty idea becomes null) and returns only the
  row id. The Resend request attaches
  the sketch as `sketch.png` with the raw base64 payload (no `data:` prefix); email is
  best-effort, so a Resend failure still keeps the saved lead.
- `db/schema.ts` defines `leads`: `id`, `email`, nullable `idea`, nullable text
  `sketch`, `locale` and `created_at`.

## Before turning the flag on

- Create the `leads` table in Neon Postgres: copy `apps/web/.env.example` to
  `apps/web/.env`, fill in `DATABASE_URL`, then from `apps/web` run
  `bun run db:generate` and `bun run db:migrate`. No migrations folder is committed;
  the table was never created, so there is no data to migrate.
- Set both `DATABASE_URL` and `RESEND_API_KEY` as Cloudflare Worker secrets, from
  `apps/web` run `bunx wrangler secret put DATABASE_URL` and
  `bunx wrangler secret put RESEND_API_KEY` (or add them in the Cloudflare dashboard
  under the Worker's Settings → Variables and Secrets), and confirm the `leads@niway.dev`
  sender is verified in Resend. `release-web.yml` only builds and runs `wrangler deploy`;
  it does not push Worker secrets from GitHub, so the `production` environment only holds
  deployment and release credentials (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
  and `RELEASE_PLEASE_TOKEN`).
- Basic rate limiting is wired in via the Cloudflare Workers `LEAD_RATE_LIMITER`
  binding in `apps/web/wrangler.jsonc` (5 requests / 60s per client IP, no extra
  account secrets). Add Cloudflare Turnstile if spam becomes an issue, since the
  endpoint accepts up to 500,000 characters of base64 PNG per submission and triggers
  an email.
- Flip `features.contactForm` to `true`, rebuild and release. `submitLead` refuses
  writes while the flag is off.

## Decisions

- **The page is exactly the design; FAQ, stack table, architecture gallery/diagram,
  "why" and "what we do" were removed with their messages and assets.** Why: the
  design is a complete page and covers that content more briefly. _Rejected:_ keeping
  the old sections alongside the new design. _Reopen when:_ visitors keep asking what
  the FAQ answered.
- **The lead form stays behind the `contactForm` flag; while it is off the contact
  sheet shows the email button and address.** Why: the Neon `leads` table and Resend
  key are not provisioned, and a dead form loses leads. _Rejected:_ shipping the form
  live before the backend exists. _Reopen when:_ the table and secrets exist (basic
  Workers rate limiting is already in place; add Turnstile if spam warrants it).
- **The lead form asks only for email, an idea and an optional sketch; `leads` drops
  name, company, type, timeline and budget.** Why: the design asks for these only, and
  the table was never created so there is nothing to migrate. _Rejected:_ keeping the
  nine-field form. _Reopen when:_ triage by email proves too slow.
- **Leads go to Neon Postgres through Drizzle with a best-effort Resend email, not D1,
  Google Sheets or mailto only.** Why: the landing advertises PostgreSQL and Neon is
  already the database on Rakoi, so there is one engine and one set of Drizzle idioms;
  D1 contradicted the pitch and was never provisioned, Sheets adds an external URL
  and token outside the repo, and mailto leaves no queryable record. _Rejected:_
  Cloudflare D1 (the original plan), Google Sheets, mailto-only. _Reopen when:_ Neon
  becomes a cost or operations problem, or the stack moves off Postgres.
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
  on, the sheet lazy-loads the email + idea + optional sketch form; without a 2D
  context its pad is replaced by the "no pad" message. `submitLead` refuses writes
  unless the flag is on.
- The Rakoi comparison stage has no feature flag.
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
- The shared `Input` and `Textarea` set 12px text, which makes iOS zoom on focus.
  Keep their overrides local to the contact form (42px high, white, 16px text below
  821px) instead of changing the shared components.
- The browser must import only the `SubmitLeadInput` type from `lead.schema.ts`;
  importing a value from that module pulls zod into the client bundle.
- The contact insert lists columns explicitly; `values(data)` would try to store the
  `niwayRef` honeypot. The sketchpad canvas uses `touch-action: none` only on the
  canvas, so the rest of the sheet scrolls normally.
