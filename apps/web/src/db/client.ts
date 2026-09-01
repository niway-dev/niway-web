import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "cloudflare:workers";

import * as schema from "./schema";

/**
 * Drizzle client over Neon's HTTP driver — the one that works on Workers,
 * where raw TCP connections aren't available. `DATABASE_URL` comes from the
 * Worker secret in production and from `apps/web/.env` in local dev.
 */
export function getDb() {
  return drizzle(neon(env.DATABASE_URL), { schema });
}
