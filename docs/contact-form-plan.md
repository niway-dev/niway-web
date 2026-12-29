# Contact form — options and recommendation

Status: **built** — option 3 (Drizzle + Resend), on **Neon Postgres**. The code
is in `apps/web/src/db/`, `apps/web/src/lead.functions.ts`, and
`apps/web/src/components/contact-form.tsx`; the Neon database and Resend key
still need one-time provisioning — see the README's "Contact form / leads"
section. This doc keeps the reasoning for picking a real database over the
alternatives.

## Amendment — store moved from D1 to Neon

Option 3 originally used Cloudflare D1 (SQLite). Its strongest argument was
that D1 matched the stack the landing copy advertised. The copy-deck-v1
rewrite dropped that claim: the landing now advertises **PostgreSQL**
(`packages/i18n/messages/en.json` → `rowBackendTools`), so storing leads in
SQLite contradicted the pitch instead of dogfooding it. Neon is also the same
Postgres we already run on rakoi, which means one database engine and one set
of Drizzle idioms across both projects. Nothing was migrated — the D1 database
was never actually provisioned.

## What this actually is

Not a waitlist. A waitlist is pre-launch signup for a product that doesn't
exist yet ("tell me when this ships"). This is **lead intake** for a services
business: someone describes a project, we want the message plus enough
structure (project type, timeline, budget range) to triage it fast. Simpler
shape than a waitlist — no need for invite codes, position-in-line, etc.

## Options

### 1. Stay on `mailto:` (today's placeholder)

Zero infra. No structured data, no record of who asked what, nothing to
query later. Fine as a stopgap, not something to grow on.

### 2. Google Sheets as the store (Apps Script web app as the "backend")

Form POSTs to an Apps Script web app URL, which appends a row to a Sheet.

- **Pros:** no deploy, no schema, anyone non-technical can sort/filter/export
  immediately, up in under an hour.
- **Cons:** another external URL/token to manage outside the repo, no real
  validation or type safety, doesn't match the "we build things properly"
  positioning if it's ever mentioned, awkward to query programmatically later
  (e.g. to power a simple internal dashboard).
- **Verdict:** legitimate solo-founder stopgap, not what I'd recommend given
  the stack you already run.

### 3. Cloudflare D1 + Drizzle (recommended)

A `leads` table (name, email, company, project type, description, timeline,
budget range, locale, created_at) in Cloudflare D1, written through a
TanStack Start server function (`createServerFn`, same pattern already used
for `apps/web/src/i18n.functions.ts`) — no separate backend app needed, `apps/web`
already deploys to Cloudflare Workers.

- **Pros:** zero new services, D1's free tier easily covers early-stage
  volume, matches the exact stack the copy deck itself advertises ("Drizzle
  ORM", "Cloudflare Workers, D1, R2, KV"), gives a real queryable record you
  can later put behind a tiny `/admin/leads` view if useful, full type safety
  end to end.
- **Cons:** more upfront work than the other two — schema, migration, the
  server function, basic spam/rate-limit handling (e.g. a honeypot field or
  Turnstile).
- **Email notification:** D1 alone doesn't message you when a row lands, so
  pair it with **Resend** (generous free tier, one `fetch` call, no SDK) to
  email `contacto@niway.dev` on each submission — gives immediate visibility
  on top of the permanent record.

## Recommendation

Ship `mailto:` now (already done). When it's worth the half-day of work:
**Cloudflare D1 + Drizzle + a Resend notification**. It's the option that
costs nothing extra to run, matches the stack you're already marketing, and
gives you both a real record and an immediate ping — without adding a
third-party form vendor or a spreadsheet as infrastructure.
