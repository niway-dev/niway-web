import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import { z } from "zod";

import { getDb } from "./db/client";
import { leads } from "./db/schema";
import { features } from "./features";

const CONTACT_EMAIL = "contact@niway.dev";

export const submitLeadSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.email().max(200),
  company: z.string().trim().max(200).optional(),
  projectType: z.enum(["new", "existing", "team", "consulting", "unsure"]),
  description: z.string().trim().min(10).max(4000),
  timeline: z.enum(["asap", "1-3m", "3-6m", "exploring"]),
  budget: z.string().trim().max(200).optional(),
  locale: z.enum(["en", "es"]),
});

export type SubmitLeadInput = z.infer<typeof submitLeadSchema>;

/**
 * Persist a landing-page lead in D1 and notify contact@niway.dev via Resend.
 * The email is best-effort: if Resend fails, the lead is still saved and the
 * submission still counts as a success (there's a permanent record either way).
 */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator(submitLeadSchema)
  .handler(async ({ data }) => {
    // The form is only hidden in the UI when the flag is off — the server
    // function stays reachable, so refuse here too rather than writing to a
    // table that may not exist yet.
    if (!features.contactForm) {
      throw new Error("The contact form is currently disabled");
    }

    const db = getDb();
    const [lead] = await db.insert(leads).values(data).returning();

    await notifyByEmail(data).catch((error: unknown) => {
      console.error("[lead] Resend notification failed:", error);
    });

    return { id: lead?.id };
  });

async function notifyByEmail(data: SubmitLeadInput) {
  if (!env.RESEND_API_KEY) {
    console.warn("[lead] RESEND_API_KEY not set — skipping email notification");
    return;
  }

  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    `Project type: ${data.projectType}`,
    `Timeline: ${data.timeline}`,
    data.budget ? `Budget: ${data.budget}` : null,
    `Locale: ${data.locale}`,
    "",
    data.description,
  ].filter((line): line is string => line !== null);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Niway <leads@niway.dev>",
      to: [CONTACT_EMAIL],
      reply_to: data.email,
      subject: `New project inquiry from ${data.name}`,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded with ${response.status}: ${await response.text()}`);
  }
}
