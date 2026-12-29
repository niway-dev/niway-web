# NIWAY

Source code of [niway.dev](https://niway.dev), the bilingual (Spanish/English) website of NIWAY, a small product studio based in Lima, Peru.

## 🚀 Getting Started

Requires [Bun](https://bun.sh) 1.3.4.

```bash
git clone https://github.com/niway-dev/niway-web.git
cd niway-web
bun install
bun run dev:web
```

The site runs at [http://localhost:3001](http://localhost:3001). No environment variables are needed to start it: the contact form is disabled, and the `DATABASE_URL` and `RESEND_API_KEY` values from `apps/web/.env.example` only matter when enabling it.

## 📁 Project Structure

```
niway-web/
├── apps/
│   ├── web/              # Public website (React + TanStack Start on Cloudflare Workers)
│   └── fumadocs/         # Documentation site (Next.js + Fumadocs)
├── packages/
│   ├── config/           # Shared TypeScript configuration
│   ├── i18n/             # ES/EN messages and locale provider (use-intl)
│   └── web-ui/           # Shared React components (Base UI, Tailwind CSS)
```

## 🛠️ Available Scripts

From the repository root:

- `bun run prepare` - Install Git hooks (runs automatically on install)
- `bun run dev` - Start all applications in development mode
- `bun run dev:web` - Start only the web application
- `bun run build` - Build all applications
- `bun run check-types` - Check TypeScript types
- `bun run test` - Run tests
- `bun run lint` - Lint with oxlint
- `bun run format` - Format all files with oxfmt
- `bun run format:tracked` - Format only tracked files
- `bun run format:check` - Check formatting of tracked files
- `bun run check` - Run lint and format

In `apps/web`:

- `bun run dev` - Local dev server (Vite)
- `bun run build` - Production build
- `bun run serve` - Preview the production build
- `bun run deploy` - Build and deploy to Cloudflare Workers
- `bun run deploy:dry-run` - Build and validate the deploy without publishing
- `bun run wrangler:dev` - Local dev against the Workers runtime
- `bun run check-types` - Check TypeScript types
- `bun run cf-typegen` - Generate Wrangler types
- `bun run db:generate` - Generate SQL migrations with Drizzle Kit
- `bun run db:migrate` - Apply migrations to the database
- `bun run db:push` - Push the schema to the database
- `bun run db:studio` - Open Drizzle Studio (database GUI)

## 🚢 Deployment

### Cloudflare Workers (Wrangler)

`apps/web` deploys as a single Worker, configured in `apps/web/wrangler.jsonc`
and served on `niway.dev` / `www.niway.dev`.

```bash
cd apps/web

bun run dev             # local dev (Vite)
bun run wrangler:dev    # local dev against the Workers runtime
bun run deploy:dry-run  # build + validate the deploy without publishing
bun run deploy          # build + publish to production
```

### Releasing to production

**`main` is the current state of the code; production is a tag.** Promotion is
cutting a tag, not merging a branch.

Releases are automated with [release-please](https://github.com/googleapis/release-please):

1. Merge conventional-commit PRs (`feat:`, `fix:`, …) into `main`.
2. `release-please.yml` keeps a rolling **release PR** open, accumulating the
   changelog and recomputing the next version on every merge.
3. **Merging that release PR is the act of releasing.** It bumps the version,
   writes `CHANGELOG.md` and pushes a `vX.Y.Z` tag.
4. That tag triggers `release-web.yml`, which checks out the tagged commit and
   publishes the Worker with `cloudflare/wrangler-action`.

To roll back, re-run `release-web.yml`'s run for the older tag from the Actions
UI — it re-checks out that tag. (`workflow_dispatch` is an escape hatch: it
checks out whatever ref you pick, so it can ship unreleased commits.)

The `production` environment needs `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` to authenticate, plus `RELEASE_PLEASE_TOKEN` — a
fine-grained PAT with `Contents: read/write` and `Pull requests: read/write`. The
PAT is not optional: a tag pushed by the default `GITHUB_TOKEN` does **not**
trigger tag workflows, so the release would cut but nothing would deploy.

### Contact form / leads (one-time setup)

The landing's contact form asks for an email, an idea and an optional sketch
(stored as a PNG data URL in the `leads` table: `email`, nullable `idea`, nullable
`sketch`, `locale`, `created_at`). It stores submissions in a Neon Postgres database
and notifies `contact@niway.dev` via Resend. Provision it once:

```bash
cd apps/web
cp .env.example .env      # then fill in DATABASE_URL (Neon) and RESEND_API_KEY
bun run db:generate       # generate the SQL migration from src/db/schema.ts
bun run db:migrate        # apply it to the Neon database
```

`apps/web/.env` is gitignored and read by both wrangler and drizzle-kit, so the
same file covers local dev and migrations. No migrations folder is committed; run
`db:generate` after changing `src/db/schema.ts`.

The form is currently **off** behind the `contactForm` flag in
`apps/web/src/features.ts` — the section renders a plain email CTA instead, and
`submitLead` refuses to write. Before flipping the flag to `true`: apply the
migration above, set both Worker secrets (`cd apps/web && bunx wrangler secret put
DATABASE_URL`, and likewise `RESEND_API_KEY`, or add them in the Cloudflare dashboard
under the Worker's Settings → Variables and Secrets — `release-web.yml` only builds and
deploys, it does not push Worker secrets from GitHub, so the `production` environment only
holds deployment and release credentials: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
and `RELEASE_PLEASE_TOKEN`). Basic rate limiting is already configured via the
`LEAD_RATE_LIMITER` Workers binding in `apps/web/wrangler.jsonc` (5 requests / 60s per IP);
add Cloudflare Turnstile if stronger bot protection is needed. Then flip the flag and release.

See `docs/features/home.md` for the form behaviour, provisioning checklist and the
reasoning behind Neon Postgres + Drizzle + Resend.

## 📚 Documentation

`apps/fumadocs` is a separate Next.js + Fumadocs documentation site whose content is outdated, and `docs/` holds working notes.

## 🏗️ Tech Stack

- **React 19** and **TanStack Start / Router / Query** for the web app
- **Vite 8** with **Tailwind CSS v4** and **Base UI** components from `packages/web-ui`
- **use-intl** for the Spanish/English messages in `packages/i18n`
- **Drizzle ORM** over **Neon Postgres** for contact-form leads
- **Cloudflare Workers** via Wrangler
- **Next.js** and **Fumadocs** for the documentation site
- **Turborepo**, **TypeScript**, **Zod**, **oxlint**, **oxfmt**, and **Husky**

## 🙏 Credits

Started from the [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack) template.

## 📝 License

MIT — see [LICENSE](LICENSE) for details.

## 🤝 Contributing

Contributions are welcome via pull requests.
