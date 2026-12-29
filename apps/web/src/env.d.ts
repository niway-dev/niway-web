// Secrets, merged into the generated `Cloudflare.Env` / `Env` interfaces from
// worker-configuration.d.ts (see the comment at the bottom of that file — this
// is the documented extension point). Bindings declared in wrangler.jsonc are
// already typed there by `bun run cf-typegen`; secrets are not, since they only
// exist at runtime (`wrangler secret put` in prod, `apps/web/.env` locally).
declare namespace Cloudflare {
  interface Env {
    DATABASE_URL: string;
    RESEND_API_KEY: string;
  }
}
