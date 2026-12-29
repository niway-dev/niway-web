import { useTranslations } from "@niway-web/i18n";
import { buttonVariants, cn } from "@niway-web/web-ui";

import { LanguageSwitcher } from "../language-switcher";
import { NiwayLogo } from "../logo";

const NAV_LINKS = [
  { key: "services", href: "#capas" },
  { key: "process", href: "#proceso" },
  { key: "lab", href: "#lab" },
  { key: "about", href: "#nosotros" },
] as const;

export function HomeHeader() {
  const t = useTranslations("nav");

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#1E1E1E] focus:px-4 focus:py-2.5 focus:font-heading focus:text-[18px] focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#1E1E1E]"
      >
        {t("skipToContent")}
      </a>
      <header className="sticky top-0 z-30 bg-background">
        <div className="mx-auto flex max-w-[1304px] flex-wrap items-center gap-x-9 gap-y-2 px-8 py-3.5 box-border">
          <a href="#inicio" aria-label="Niway" className="flex h-11 items-center">
            <NiwayLogo />
          </a>
          <nav
            aria-label={t("label")}
            className="flex min-w-0 flex-[1_1_auto] gap-7 font-heading text-[18px] [@media(max-width:820px)]:order-3 [@media(max-width:820px)]:w-full [@media(max-width:820px)]:overflow-x-auto [@media(max-width:820px)]:[&_a]:whitespace-nowrap"
          >
            {NAV_LINKS.map(({ key, href }) => (
              <a key={key} href={href} className="py-2.5 text-foreground hover:text-[#C2184B]">
                {t(key)}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-[18px] font-heading text-[18px]">
            <LanguageSwitcher />
            <div className="[@media(max-width:520px)]:hidden">
              <a
                href="#contacto"
                className={cn(buttonVariants({ variant: "raised", size: "header" }))}
              >
                {t("cta")}
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
