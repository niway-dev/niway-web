# Hiring Tool

A modern web application for tracking job interviews and managing hiring processes. Built to help job seekers organize their applications, track company information, and manage interactions with potential employers.

## 🎯 Features

- **Hiring Process Management** - Create and track multiple job applications with status tracking (ongoing, rejected, dropped-out, hired)
- **Company Information** - Store comprehensive company details including salary, benefits, location, website, and contact information
- **Interview Tracking** - Track interview sessions and interactions with companies (prepared for future implementation)
- **User Authentication** - Secure authentication with Better-Auth
- **Responsive Design** - Modern, mobile-friendly interface built with TailwindCSS and shadcn/ui

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) (v1.3.4 or higher)
- PostgreSQL database
- Node.js 18+ (if not using Bun)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd hiring-tool
```

2. Install dependencies:

```bash
bun install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env` in `apps/server/` (if available)
   - Configure your PostgreSQL connection string
   - Set up authentication secrets

4. Set up the database:

```bash
bun run db:push
```

5. Start the development servers:

```bash
bun run dev
```

The application will be available at:

- **Web App**: [http://localhost:3001](http://localhost:3001)
- **API Server**: [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
hiring-tool/
├── apps/
│   ├── web/              # Frontend application (React + TanStack Start)
│   ├── server/            # Backend API (Elysia)
│   └── fumadocs/         # Documentation site
├── packages/
│   ├── auth/             # Authentication configuration
│   ├── db/                # Database schema & Drizzle ORM
│   ├── domain/            # Domain types, constants, and utilities
│   └── config/            # Shared TypeScript configuration
```

## 🛠️ Available Scripts

### Development

- `bun run dev` - Start all applications in development mode
- `bun run dev:web` - Start only the web application
- `bun run dev:server` - Start only the server

### Building

- `bun run build` - Build all applications for production

### Database

- `bun run db:push` - Push schema changes to database
- `bun run db:studio` - Open Drizzle Studio (database GUI)
- `bun run db:generate` - Generate migration files
- `bun run db:migrate` - Run database migrations

### Code Quality

- `bun run check-types` - Check TypeScript types across all apps
- `bun run lint` - Lint all files with oxlint
- `bun run format` - Format all files with oxfmt
- `bun run format:tracked` - Format only tracked files (excludes untracked)
- `bun run check` - Run both lint and format (linting & formatting)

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
deploys, it does not push secrets from GitHub, so the `production` environment carries
only `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`), and add rate limiting or
Cloudflare Turnstile to the public endpoint, which stores images and sends email. Then
flip the flag and release.

See `docs/features/home.md` for the form behaviour, provisioning checklist and the
reasoning behind Neon Postgres + Drizzle + Resend.

## 📚 Documentation

Comprehensive documentation is available in the `apps/fumadocs` directory:

- **Backend Patterns**: API response types, error handling, promise handlers
- **Frontend Patterns**: Data fetching, hooks, component patterns
- **Architecture**: System design and decision records
- **Features**: Implementation details for each feature

## 🏗️ Tech Stack

This project was built using the [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack) template as a foundation.

### Frontend

- **React 19** - UI library
- **TanStack Start** - SSR framework with file-based routing
- **TanStack Router** - Type-safe routing
- **TanStack Query** - Data fetching and caching
- **TanStack Form** - Form state management
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Reusable UI components
- **Eden Treaty** - End-to-end type-safe API client

### Backend

- **Elysia** - Type-safe, high-performance web framework
- **Bun** - JavaScript runtime and package manager
- **Drizzle ORM** - TypeScript-first SQL ORM
- **PostgreSQL** - Relational database
- **Better-Auth** - Authentication library

### Development Tools

- **TypeScript** - Type safety
- **Turborepo** - Monorepo build system
- **Oxlint** - Fast linter
- **Oxfmt** - Code formatter
- **Husky** - Git hooks
- **Drizzle Studio** - Database GUI

### Architecture

- **Monorepo** - Turborepo for managing multiple packages
- **Domain-Driven Design** - Separated domain, infrastructure, and application layers
- **Type Safety** - End-to-end type safety from database to frontend

## 🙏 Credits

This project was created using the [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack) template, a modern TypeScript stack that combines React, TanStack Start, Elysia, and more. Special thanks to [AmanVarshney01](https://github.com/AmanVarshney01) for creating this excellent starter template.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

The MIT License allows you to:

- ✅ Use the code commercially
- ✅ Modify the code
- ✅ Distribute the code
- ✅ Use privately

**The only requirement is that you include the original copyright notice and license when you use, modify, or distribute the code.**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Note**: This project is actively under development. Some features may be in progress or planned for future releases.
