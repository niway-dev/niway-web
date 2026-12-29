import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["X-Content-Type-Options", "nosniff"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["X-Frame-Options", "DENY"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
  ["Strict-Transport-Security", "max-age=31536000; includeSubDomains"],
];

function appendVary(headers: Headers, values: string[]): void {
  const merged = (headers.get("Vary") ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  const existing = new Set(merged.map((entry) => entry.toLowerCase()));

  for (const value of values) {
    if (!existing.has(value.toLowerCase())) {
      merged.push(value);
      existing.add(value.toLowerCase());
    }
  }

  headers.set("Vary", merged.join(", "));
}

export function applyResponseHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of SECURITY_HEADERS) {
    headers.set(name, value);
  }
  const contentType = headers.get("Content-Type") ?? "";
  if (contentType.toLowerCase().includes("text/html")) {
    appendVary(headers, ["Accept-Language", "Cookie"]);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default createServerEntry({
  async fetch(request) {
    const response = await handler.fetch(request);
    return applyResponseHeaders(response);
  },
});
