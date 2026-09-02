import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Contact-form submissions from the landing page ("Cuéntanos tu proyecto").
 * Lives in Neon (Postgres) — same database provider as the rest of our stack.
 */
export const leads = pgTable("leads", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  projectType: text("project_type").notNull(),
  description: text("description").notNull(),
  timeline: text("timeline").notNull(),
  budget: text("budget"),
  locale: text("locale").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
