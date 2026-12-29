import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRouter as createTanStackRouter, Link, useRouter } from "@tanstack/react-router";

import { useTranslations } from "@niway-web/i18n";
import { Button } from "@niway-web/web-ui";

import { routeTree } from "./routeTree.gen";

function PendingPage() {
  const t = useTranslations("system");
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="animate-pulse text-lg">{t("loading")}</div>
    </div>
  );
}

function NotFoundPage() {
  const t = useTranslations("system");
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="font-heading text-4xl">{t("notFoundTitle")}</h1>
        <p className="text-muted-foreground">{t("notFoundText")}</p>
        <Link to="/" className="inline-block text-sm font-medium text-primary hover:underline">
          {t("notFoundCta")} →
        </Link>
      </div>
    </div>
  );
}

function ServerErrorPage({ reset }: { reset?: () => void }) {
  const t = useTranslations("system");
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="font-heading text-4xl">{t("serverErrorTitle")}</h1>
        <p className="text-muted-foreground">{t("serverErrorText")}</p>
        <Button
          variant="outline"
          onClick={() => {
            reset?.();
            void router.invalidate().catch(() => {});
          }}
        >
          {t("serverErrorCta")}
        </Button>
      </div>
    </div>
  );
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

export const getRouter = () => {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    context: { queryClient },
    defaultPendingComponent: PendingPage,
    defaultNotFoundComponent: NotFoundPage,
    defaultErrorComponent: ServerErrorPage,
    Wrap: ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
  });
  return router;
};

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
