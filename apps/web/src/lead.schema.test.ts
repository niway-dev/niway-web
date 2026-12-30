import { describe, expect, it } from "vitest";

import { isValidLeadEmail } from "./lead.email";
import { submitLeadSchema } from "./lead.schema";

const PNG_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/lK3Q6wAAAABJRU5ErkJggg==";

const base = {
  email: "person@example.com",
  locale: "en" as const,
  niwayRef: "",
};

describe("submitLeadSchema", () => {
  it("rejects email alone without an idea or sketch", () => {
    expect(submitLeadSchema.safeParse(base).success).toBe(false);
  });

  it("accepts an idea without a sketch", () => {
    expect(submitLeadSchema.safeParse({ ...base, idea: "A small tool for invoices" }).success).toBe(
      true,
    );
  });

  it("accepts a sketch without an idea", () => {
    expect(submitLeadSchema.safeParse({ ...base, sketch: PNG_DATA_URL }).success).toBe(true);
  });

  it("trims email and idea and rejects an invalid email", () => {
    const parsed = submitLeadSchema.parse({
      ...base,
      email: "  person@example.com  ",
      idea: "  A small tool  ",
    });
    expect(parsed.email).toBe("person@example.com");
    expect(parsed.idea).toBe("A small tool");
    expect(submitLeadSchema.safeParse({ ...base, email: "not-an-email", idea: "x" }).success).toBe(
      false,
    );
  });

  it("rejects an oversized sketch", () => {
    const sketch = `data:image/png;base64,iVBORw0KGgo${"A".repeat(500_000)}`;
    expect(submitLeadSchema.safeParse({ ...base, sketch }).success).toBe(false);
  });

  it("rejects a sketch that is not a real PNG data URL", () => {
    expect(
      submitLeadSchema.safeParse({ ...base, sketch: "data:image/jpeg;base64,iVBORw0KGgoAAAA" })
        .success,
    ).toBe(false);
    expect(
      submitLeadSchema.safeParse({ ...base, sketch: "data:image/png;base64,AAAA" }).success,
    ).toBe(false);
  });

  it("rejects an empty PNG data URL", () => {
    expect(submitLeadSchema.safeParse({ ...base, sketch: "data:image/png;base64," }).success).toBe(
      false,
    );
  });

  it("client email check agrees with the server schema on good and bad addresses", () => {
    const longestValidLocal = "a".repeat(200 - "@example.com".length);
    const cases = [
      { email: "person@example.com", valid: true },
      { email: "a@b.co", valid: true },
      { email: "first.last+tag@sub.example.co", valid: true },
      { email: "o'brien@example.ie", valid: true },
      { email: "user_name-1@example-domain.org", valid: true },
      { email: "UPPER@EXAMPLE.COM", valid: true },
      { email: "  person@example.com  ", valid: true },
      { email: "a@x-.com", valid: true },
      { email: `${longestValidLocal}@example.com`, valid: true },

      { email: "not-an-email", valid: false },
      { email: "", valid: false },
      { email: "a@b.c", valid: false },
      { email: "a..b@x.com", valid: false },
      { email: "a@x.c1", valid: false },
      { email: ".a@x.com", valid: false },
      { email: "a.@x.com", valid: false },
      { email: "a@-x.com", valid: false },
      { email: "a@x..com", valid: false },
      { email: "a@x", valid: false },
      { email: "@example.com", valid: false },
      { email: "a@@example.com", valid: false },
      { email: "a b@example.com", valid: false },
      { email: "a@exa_mple.com", valid: false },
      { email: `${"a".repeat(200 - "@example.com".length + 1)}@example.com`, valid: false },
    ];

    for (const { email, valid } of cases) {
      const server = submitLeadSchema.safeParse({ ...base, email, idea: "x" }).success;
      expect(server, `server: ${JSON.stringify(email)}`).toBe(valid);
      expect(isValidLeadEmail(email), `client: ${JSON.stringify(email)}`).toBe(valid);
    }
  });
});
