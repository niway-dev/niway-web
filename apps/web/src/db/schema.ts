import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Contact-form submissions from the landing page ("What do you have in mind?").
 * Lives in Neon (Postgres) — same database provider as the rest of our stack.
 */
export const leads = pgTable("leads", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  email: text("email").notNull(),
  idea: text("idea"),
  sketch: text("sketch"),
  locale: text("locale").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
