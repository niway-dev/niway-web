import { DEFAULT_LOCALE, isLocale, normalizeLocale, type Locale } from "./config";

export const LOCALE_COOKIE = "LOCALE";

const LOCALE_COOKIE_RE = new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;\\s]+)`);

function matchSupportedLocale(tag: string | null | undefined): Locale | null {
  if (!tag) return null;
  const base = tag.trim().toLowerCase().split("-")[0] ?? "";
  return isLocale(base) ? base : null;
}

/**
 * Parse an HTTP Accept-Language header honoring q-values (0..1) and fallbacks.
 * Entries with q=0 are excluded; ties preserve header order.
 */
export function parseAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return DEFAULT_LOCALE;

  const candidates: Array<{ tag: string; q: number; index: number }> = [];

  header.split(",").forEach((rawPart, index) => {
    const [rawTag, ...params] = rawPart.split(";");
    const tag = rawTag?.trim() ?? "";
    if (!tag || tag === "*") return;

    let q = 1;
    for (const param of params) {
      const match = param.trim().match(/^q\s*=\s*(.+)$/i);
      if (!match?.[1]) continue;
      const parsed = Number(match[1].trim());
      if (Number.isNaN(parsed) || parsed < 0 || parsed > 1) return;
      q = parsed;
      break;
    }

    if (q <= 0) return;
    candidates.push({ tag, q, index });
  });

  candidates.sort((a, b) => b.q - a.q || a.index - b.index);

  for (const candidate of candidates) {
    const supported = matchSupportedLocale(candidate.tag);
    if (supported) return supported;
  }

  return DEFAULT_LOCALE;
}

/** Browser: cookie → navigator.languages / navigator.language → default. */
export function detectLocaleWeb(): Locale {
  const fromCookie = readCookie(LOCALE_COOKIE);
  if (fromCookie) return normalizeLocale(fromCookie);
  if (typeof navigator !== "undefined") {
    if (Array.isArray(navigator.languages)) {
      for (const language of navigator.languages) {
        const supported = matchSupportedLocale(language);
        if (supported) return supported;
      }
    }
    return normalizeLocale(navigator.language);
  }
  return DEFAULT_LOCALE;
}

export function persistLocaleWeb(locale: Locale): void {
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? ";Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax${secure}`;
}

/** Server (SSR): cookie → Accept-Language (with q-values & fallbacks) → default. */
export function detectLocaleFromRequest(req: Request): Locale {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const match = cookieHeader.match(LOCALE_COOKIE_RE);
  if (match?.[1]) return normalizeLocale(match[1]);
  return parseAcceptLanguage(req.headers.get("accept-language"));
}

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;\\s]+)`));
  return match?.[1];
}
