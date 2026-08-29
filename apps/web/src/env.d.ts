// Project-specific bindings, merged into the generated `Cloudflare.Env` /
// `Env` interfaces from worker-configuration.d.ts (see the comment at the
// bottom of that file — this is the documented extension point).
declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    RESEND_API_KEY: string;
  }
}
