import type { QueryClient } from "@tanstack/react-query";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { HeadContent, Scripts, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type { ReactNode } from "react";

import { I18nProvider, messages, useLocale } from "@niway-web/i18n";
import { detectLocaleWeb, persistLocaleWeb } from "@niway-web/i18n/web";
import { Toaster } from "@niway-web/web-ui";

import { getInitialLocale } from "../i18n.functions";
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
        title: "Niway — Independent Software Design & Development Studio",
      },
      {
        name: "description",
        content:
          "Work directly with senior engineers in Lima, Peru. Niway designs and builds web, mobile, and desktop software from first sketch to launch.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:site_name",
        content: "Niway",
      },
      {
        property: "og:url",
        content: "https://niway.dev/",
      },
      {
        property: "og:locale",
        content: "en_US",
      },
      {
        property: "og:locale:alternate",
        content: "es_PE",
      },
      {
        property: "og:title",
        content: "Niway — Independent Software Design & Development Studio",
      },
      {
        property: "og:description",
        content:
          "Work directly with senior engineers in Lima, Peru. Niway designs and builds web, mobile, and desktop software from first sketch to launch.",
      },
      {
        property: "og:image",
        content: "https://niway.dev/og-image.png",
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        property: "og:image:alt",
        content: "Niway — Every product starts with a sketch.",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Niway — Independent Software Design & Development Studio",
      },
      {
        name: "twitter:description",
        content:
          "Work directly with senior engineers in Lima, Peru. Niway designs and builds web, mobile, and desktop software from first sketch to launch.",
      },
      {
        name: "twitter:image",
        content: "https://niway.dev/og-image.png",
      },
      {
        name: "twitter:image:alt",
        content: "Niway — Every product starts with a sketch.",
      },
      {
        name: "theme-color",
        content: "#E6E6E6",
      },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "any",
      },
      {
        rel: "icon",
        href: "/favicon-32x32.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        rel: "icon",
        href: "/favicon-16x16.png",
        type: "image/png",
        sizes: "16x16",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "mask-icon",
        href: "/safari-pinned-tab.svg",
        color: "#FF0074",
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
      {
        rel: "preload",
        href: "/fonts/excalifont.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/geist-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
});

// Critical inline styles to prevent flash of unstyled content
const criticalStyles = `
  html, body {
    background-color: #e6e6e6;
    color: #1e1e1e;
    margin: 0;
    padding: 0;
  }
`;

function RootDocument({ children }: { children: ReactNode }) {
  const loaderLocale = Route.useMatch({
    select: (match) => (match.status === "error" ? undefined : match.loaderData?.locale),
  });
  const initialLocale = loaderLocale ?? detectLocaleWeb();

  return (
    <I18nProvider
      initialLocale={initialLocale}
      messagesByLocale={messages}
      onLocaleChange={persistLocaleWeb}
    >
      <RootHtml>{children}</RootHtml>
    </I18nProvider>
  );
}

function RootHtml({ children }: { children: ReactNode }) {
  const locale = useLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        <div className="min-h-svh">{children}</div>
        <Toaster richColors />
        <TanStackRouterDevtools position="bottom-left" />
        <ReactQueryDevtools position="bottom" buttonPosition="bottom-right" />
        <Scripts />
      </body>
    </html>
  );
}
