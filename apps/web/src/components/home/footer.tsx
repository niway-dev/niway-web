import { useTranslations } from "@niway-web/i18n";

import { NiwayLogo } from "../logo";
import { ArrowUpRightIcon } from "./icons";

export function SiteFooter({ year }: { year: number }) {
  const t = useTranslations("footer");
  const tSystem = useTranslations("system");

  return (
    <footer className="border-t border-[#C6C6C6] shadow-[inset_0_1px_0_#FFFFFF]">
      <div className="mx-auto box-border flex max-w-[1304px] flex-wrap items-center justify-between gap-x-14 gap-y-7 px-8 pt-11 pb-[52px]">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <NiwayLogo />
          <p className="font-heading text-[21px]">{t("tagline")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px] text-[#55555A]">
          <span>{t("location")}</span>
          <a
            href="https://www.linkedin.com/company/106864455"
            target="_blank"
            rel="noopener noreferrer"
            className="py-[11px] font-medium text-foreground hover:text-[#C2184B]"
          >
            {t("linkedin")}
            <ArrowUpRightIcon />
            <span className="sr-only"> {tSystem("opensInNewTab")}</span>
          </a>
          <a
            href={`mailto:${t("email")}`}
            className="py-[11px] font-medium text-foreground hover:text-[#C2184B]"
          >
            {t("email")}
          </a>
          <span>{t("copyright", { year })}</span>
        </div>
      </div>
    </footer>
  );
}
