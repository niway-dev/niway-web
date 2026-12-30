import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader, setResponseStatus } from "@tanstack/react-start/server";
import { env } from "cloudflare:workers";

import { getDb } from "./db/client";
import { leads } from "./db/schema";
import { features } from "./features";
import { submitLeadSchema, type SubmitLeadInput } from "./lead.schema";

const CONTACT_EMAIL = "contact@niway.dev";
const SKETCH_PREFIX = "data:image/png;base64,";
const RATE_LIMIT_PERIOD_SECONDS = 60;
const RESEND_TIMEOUT_MS = 10_000;

export type { SubmitLeadInput };

function getRateLimitKey(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return `lead:${cfIp}`;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return `lead:${forwarded}`;
  return "lead:unknown";
}

/**
 * Persist a landing-page lead in Neon Postgres and notify contact@niway.dev via Resend.
 * The email is best-effort: if Resend fails, the lead is still saved and the
 * submission still counts as a success (there's a permanent record either way).
 */
export const submitLead = createServerFn({ method: "POST" })
  .validator(submitLeadSchema)
  .handler(async ({ data }) => {
    // The form is only hidden in the UI when the flag is off — the server
    // function stays reachable, so refuse here too rather than writing to a
    // table that may not exist yet.
    if (!features.contactForm) {
      throw new Error("The contact form is currently disabled");
    }

    if (env.LEAD_RATE_LIMITER) {
      const { success } = await env.LEAD_RATE_LIMITER.limit({
        key: getRateLimitKey(getRequest()),
      });
      if (!success) {
        console.warn("[lead] rate limit exceeded");
        setResponseStatus(429);
        setResponseHeader("Retry-After", String(RATE_LIMIT_PERIOD_SECONDS));
        throw new Error("Too many requests");
      }
    }

    // A filled honeypot is a bot: log without personal data and report success
    // without storing or emailing.
    if (data.niwayRef) {
      console.warn("[lead] honeypot triggered");
      return { id: null };
    }

    const db = getDb();
    const [lead] = await db
      .insert(leads)
      .values({
        email: data.email,
        idea: data.idea?.trim() || null,
        sketch: data.sketch ?? null,
        locale: data.locale,
      })
      .returning({ id: leads.id });

    await notifyByEmail(data).catch((error: unknown) => {
      console.error("[lead] Resend notification failed:", error);
    });

    return { id: lead?.id ?? null };
  });

async function notifyByEmail(data: SubmitLeadInput) {
  if (!env.RESEND_API_KEY) {
    console.warn("[lead] RESEND_API_KEY not set — skipping email notification");
    return;
  }

  const lines = [
    `Email: ${data.email}`,
    `Locale: ${data.locale}`,
    data.sketch ? "Sketch: attached as sketch.png" : null,
    "",
    data.idea?.trim() || "(no message)",
  ].filter((line): line is string => line !== null);

  const sketch = data.sketch?.replace(SKETCH_PREFIX, "");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Niway <leads@niway.dev>",
      to: [CONTACT_EMAIL],
      reply_to: data.email,
      subject: `New project idea from ${data.email}`,
      text: lines.join("\n"),
      ...(sketch ? { attachments: [{ filename: "sketch.png", content: sketch }] } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded with ${response.status}: ${await response.text()}`);
  }
}
