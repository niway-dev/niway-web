import { z } from "zod";

const SKETCH_DATA_URL = /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/;

/**
 * Validation for the landing contact form.
 *
 * The browser imports only the inferred type and repeats the two user-facing
 * checks (email shape, idea or sketch present) in plain TypeScript, so zod
 * stays on the server and out of the client bundle.
 */
function buildSubmitLeadSchema() {
  return z
    .object({
      email: z.string().trim().pipe(z.email().max(200)),
      idea: z.string().trim().max(4000).optional(),
      sketch: z.string().max(500_000).regex(SKETCH_DATA_URL).optional(),
      locale: z.enum(["en", "es"]),
      website: z.string().max(200).optional(),
    })
    .superRefine((data, ctx) => {
      const hasIdea = Boolean(data.idea);
      const hasSketch = Boolean(data.sketch);
      if (!hasIdea && !hasSketch) {
        ctx.addIssue({
          code: "custom",
          path: ["idea"],
          message: "Write an idea or add a sketch",
        });
      }
    });
}

// TanStack Start strips `.inputValidator(...)` on the client and leaves a
// side-effect import of this module. Marking the factory call pure lets the
// client build drop zod while the server still runs the schema.
export const submitLeadSchema = /* @__PURE__ */ buildSubmitLeadSchema();

export type SubmitLeadInput = z.infer<typeof submitLeadSchema>;
