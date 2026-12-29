// Plain TypeScript so the browser can import it without pulling zod into the
// client bundle. Keep this rule in sync with zod's `z.email()` on the server
// (the tests assert both accept and reject the same addresses).
const EMAIL_PATTERN =
  /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

const EMAIL_MAX_LENGTH = 200;

export function isValidLeadEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(trimmed);
}
