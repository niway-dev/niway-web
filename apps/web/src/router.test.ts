import { RouterProvider, createMemoryHistory } from "@tanstack/react-router";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { messages } from "@niway-web/i18n";
import { LOCALE_COOKIE } from "@niway-web/i18n/web";

const { getInitialLocaleMock } = vi.hoisted(() => ({
  getInitialLocaleMock: vi.fn<() => Promise<"en" | "es">>(),
}));

vi.mock("./i18n.functions", () => ({
  getInitialLocale: () => getInitialLocaleMock(),
}));

vi.mock("./index.css?url", () => ({
  default: "/app.css",
}));

vi.mock("@tanstack/react-router-devtools", () => ({
  TanStackRouterDevtools: () => null,
}));

vi.mock("@tanstack/react-query-devtools", () => ({
  ReactQueryDevtools: () => null,
}));

vi.mock("@niway-web/web-ui", () => ({
  Button: ({
    children,
    onClick,
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    variant?: string;
  }) => createElement("button", { type: "button", onClick }, children),
  Toaster: () => null,
  buttonVariants: () => "",
  cn: (...classes: Array<string | undefined | false>) => classes.filter(Boolean).join(" "),
}));

import { getRouter } from "./router";

afterEach(() => {
  vi.unstubAllGlobals();
  getInitialLocaleMock.mockReset();
});

describe("root error boundary i18n", () => {
  it("renders the translated error page inside I18nProvider when the root loader fails on initial load", async () => {
    getInitialLocaleMock.mockRejectedValue(new Error("locale RPC failed"));

    const router = getRouter();
    router.update({
      ...router.options,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      isServer: true,
    });
    await router.load();

    const html = renderToStaticMarkup(createElement(RouterProvider, { router }));

    expect(router.state.matches[0]?.status).toBe("error");
    expect(html).toContain('<html lang="en">');
    expect(html).toContain(messages.en.system.serverErrorTitle);
    expect(html).toContain(messages.en.system.serverErrorCta);
  });

  it("keeps the switched locale and renders the error page when loader invalidation fails after a language switch", async () => {
    getInitialLocaleMock.mockResolvedValueOnce("en");

    const router = getRouter();
    router.update({
      ...router.options,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      isServer: true,
    });
    await router.load();

    // Simulate LanguageSwitcher persisting the new locale cookie before
    // calling router.invalidate({ sync: true }), then the server-fn failing.
    vi.stubGlobal("document", { cookie: `${LOCALE_COOKIE}=es` });
    getInitialLocaleMock.mockRejectedValue(new Error("network offline"));

    await router.invalidate({ sync: true });

    const html = renderToStaticMarkup(createElement(RouterProvider, { router }));

    expect(router.state.matches[0]?.status).toBe("error");
    expect(html).toContain('<html lang="es">');
    expect(html).toContain(messages.es.system.serverErrorTitle);
    expect(html).toContain(messages.es.system.serverErrorText);
    expect(html).toContain(messages.es.system.serverErrorCta);
  });

  it("reuses the root loader locale on the index route without calling getInitialLocale twice", async () => {
    getInitialLocaleMock.mockResolvedValue("es");

    const router = getRouter();
    router.update({
      ...router.options,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      isServer: true,
    });
    await router.load();

    const html = renderToStaticMarkup(createElement(RouterProvider, { router }));

    expect(getInitialLocaleMock).toHaveBeenCalledTimes(1);
    expect(html).toContain('<html lang="es">');
    expect(html).toContain(`<title>${messages.es.meta.title}</title>`);
  });
});
