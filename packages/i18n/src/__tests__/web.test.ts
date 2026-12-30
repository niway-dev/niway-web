import { afterEach, describe, expect, it, vi } from "vitest";
import {
  LOCALE_COOKIE,
  detectLocaleFromRequest,
  detectLocaleWeb,
  parseAcceptLanguage,
  persistLocaleWeb,
} from "../web";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("parseAcceptLanguage", () => {
  it("picks the highest q-value supported locale", () => {
    expect(parseAcceptLanguage("en-US;q=0.5, es-PE;q=0.9")).toBe("es");
    expect(parseAcceptLanguage("es;q=0.4, en;q=0.8")).toBe("en");
  });

  it("falls back past unsupported languages to a lower-q supported locale", () => {
    expect(parseAcceptLanguage("fr-CA, fr;q=0.9, es-419;q=0.8, en;q=0.7")).toBe("es");
    expect(parseAcceptLanguage("ja, de;q=0.9, es;q=0.3")).toBe("es");
  });

  it("preserves header order when q-values tie", () => {
    expect(parseAcceptLanguage("es-PE;q=0.8, en-US;q=0.8")).toBe("es");
    expect(parseAcceptLanguage("en;q=0.8, es;q=0.8")).toBe("en");
  });

  it("ignores entries with q=0 or invalid q-values", () => {
    expect(parseAcceptLanguage("es;q=0, en;q=0.5")).toBe("en");
    expect(parseAcceptLanguage("es;q=1.5, en;q=0.5")).toBe("en");
    expect(parseAcceptLanguage("es;q=abc, es-ES;q=0.2")).toBe("es");
  });

  it("defaults to en when no supported language matches", () => {
    expect(parseAcceptLanguage(null)).toBe("en");
    expect(parseAcceptLanguage("")).toBe("en");
    expect(parseAcceptLanguage("*, fr;q=0.9, de;q=0.8")).toBe("en");
  });
});

describe("detectLocaleFromRequest", () => {
  it("reads the anchored LOCALE cookie and ignores prefix-suffixed cookie names", () => {
    const suffixed = new Request("https://niway.dev/", {
      headers: {
        cookie: `MY_${LOCALE_COOKIE}=es; OTHER=1`,
        "accept-language": "en-US",
      },
    });
    expect(detectLocaleFromRequest(suffixed)).toBe("en");

    const exact = new Request("https://niway.dev/", {
      headers: {
        cookie: `MY_${LOCALE_COOKIE}=en; ${LOCALE_COOKIE}=es`,
        "accept-language": "en-US",
      },
    });
    expect(detectLocaleFromRequest(exact)).toBe("es");

    const first = new Request("https://niway.dev/", {
      headers: {
        cookie: `${LOCALE_COOKIE}=es; foo=bar`,
      },
    });
    expect(detectLocaleFromRequest(first)).toBe("es");
  });

  it("uses Accept-Language with q-values when the LOCALE cookie is absent", () => {
    const req = new Request("https://niway.dev/", {
      headers: {
        "accept-language": "pt-BR, pt;q=0.9, es;q=0.8, en;q=0.5",
      },
    });
    expect(detectLocaleFromRequest(req)).toBe("es");
  });
});

describe("persistLocaleWeb and detectLocaleWeb", () => {
  it("adds ;Secure when location.protocol is https:", () => {
    const doc = { cookie: "" };
    vi.stubGlobal("document", doc);
    vi.stubGlobal("location", { protocol: "https:" });

    persistLocaleWeb("es");

    expect(doc.cookie).toContain(`${LOCALE_COOKIE}=es`);
    expect(doc.cookie).toContain("SameSite=Lax");
    expect(doc.cookie).toContain(";Secure");
  });

  it("omits ;Secure on http:", () => {
    const doc = { cookie: "" };
    vi.stubGlobal("document", doc);
    vi.stubGlobal("location", { protocol: "http:" });

    persistLocaleWeb("en");

    expect(doc.cookie).toContain(`${LOCALE_COOKIE}=en`);
    expect(doc.cookie).not.toContain(";Secure");
  });

  it("anchors cookie lookup and checks navigator.languages on the client", () => {
    vi.stubGlobal("document", { cookie: `PREF_${LOCALE_COOKIE}=es` });
    vi.stubGlobal("navigator", { languages: ["fr-FR", "es-PE"], language: "fr-FR" });

    expect(detectLocaleWeb()).toBe("es");
  });
});
