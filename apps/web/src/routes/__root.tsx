import type { QueryClient } from "@tanstack/react-query";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useEffect, useState } from "react";

import { I18nProvider, messages } from "@niway-web/i18n";
import { persistLocaleWeb } from "@niway-web/i18n/web";
import { Toaster } from "@niway-web/web-ui";

import { getInitialLocale } from "../i18n.server";
import appCss from "../index.css?url";

export interface RouterAppContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  loader: async () => ({ locale: await getInitialLocale() }),
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Niway — Product Studio | Web, Mobile & Backend",
      },
      {
        name: "description",
        content:
          "Senior product studio in Lima. We build web apps, mobile apps, and the backend behind them. TypeScript end to end, edge-first. You talk to the people writing the code.",
      },
      {
        property: "og:title",
        content: "We steal fire. You launch the product.",
      },
      {
        property: "og:description",
        content:
          "Niway is a small, senior product studio. Web, mobile, backend, and infrastructure — no layers in between, no inflated promises.",
      },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
});

// Critical inline styles to prevent flash of unstyled content
const criticalStyles = `
  html, body {
    background-color: #fafafa;
    color: #0f1115;
    margin: 0;
    padding: 0;
  }
`;

function RootDocument() {
  const { locale } = Route.useLoaderData();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {!isReady && (
          <div className="fixed inset-0 z-9999 flex items-center justify-center bg-background">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-brand-pink">
              Niway
            </h1>
          </div>
        )}

        <I18nProvider
          initialLocale={locale}
          messagesByLocale={messages}
          onLocaleChange={persistLocaleWeb}
        >
          <div className="min-h-svh">
            <Outlet />
          </div>
          <Toaster richColors />
        </I18nProvider>
        <TanStackRouterDevtools position="bottom-left" />
        <ReactQueryDevtools position="bottom" buttonPosition="bottom-right" />
        <Scripts />
      </body>
    </html>
  );
}
