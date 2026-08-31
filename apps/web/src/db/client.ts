import { drizzle } from "drizzle-orm/d1";
import { env } from "cloudflare:workers";

import * as schema from "./schema";

/** Drizzle client bound to the `DB` D1 binding (see wrangler.jsonc). */
export function getDb() {
  return drizzle(env.DB, { schema });
}
