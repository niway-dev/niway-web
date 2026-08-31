import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { detectLocaleFromRequest } from "@niway-web/i18n/web";

/**
 * Resolve the locale on the server (cookie → Accept-Language → default) so
 * the first byte of HTML is already in the right language. Called from the
 * root route's loader; TanStack Start runs it on the server during SSR and
 * transparently RPCs it on client-side navigations.
 */
export const getInitialLocale = createServerFn({ method: "GET" }).handler(async () => {
  return detectLocaleFromRequest(getRequest());
});
