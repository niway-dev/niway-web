import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Contact-form submissions from the landing page ("Cuéntanos tu proyecto").
 * Lives in Cloudflare D1 — see docs/contact-form-plan.md for why.
 */
export const leads = sqliteTable("leads", {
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
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
