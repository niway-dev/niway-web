import { useTranslations } from "@niway-web/i18n";

import { ArrowUpIcon, ArrowUpRightIcon } from "./icons";

const PRODUCTS = [
  {
    key: "rakoi",
    name: "rakoiName",
    description: "rakoiDescription",
    link: "rakoiLink",
    href: "#rakoi",
    external: false,
  },
  {
    key: "wachiman",
    name: "wachimanName",
    description: "wachimanDescription",
    link: "wachimanLink",
    href: "https://github.com/niway-dev/wachiman",
    external: true,
  },
  {
    key: "kaipu",
    name: "kaipuName",
    description: "kaipuDescription",
    link: "kaipuLink",
    href: "https://kaipu.app",
    external: true,
  },
  {
    key: "laqi",
    name: "laqiName",
    description: "laqiDescription",
    link: "laqiLink",
    href: "https://www.npmjs.com/package/laqi",
    external: true,
  },
  {
    key: "yui",
    name: "yuiName",
    description: "yuiDescription",
    link: "yuiLink",
    href: "https://askyui.app",
    external: true,
  },
] as const;

const ROW_CLASS =
  "flex flex-wrap items-baseline gap-x-8 gap-y-1.5 border-t border-[#0A0A0B] py-6 text-[#F4F4F6] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,.13)]";

export function LabSection() {
  const t = useTranslations("lab");
  const tSystem = useTranslations("system");

  return (
    <section
      id="lab"
      className="scroll-mt-[76px] px-[clamp(16px,3vw,32px)] py-[clamp(24px,3vw,40px)] [@media(max-width:820px)]:scroll-mt-[136px]"
    >
      <div className="slab-dark mx-auto box-border max-w-[1240px] rounded-[18px] px-[clamp(32px,5vw,72px)] py-[clamp(32px,5vw,72px)] text-[#F4F4F6]">
        <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em]">
          {t("title")}
        </h2>
        <p className="mt-[22px] max-w-[620px] text-lg leading-[1.6] text-[#C9C9CF] text-pretty">
          {t("lead")}
        </p>
        <div className="mt-9">
          {PRODUCTS.map(({ key, name, description, link, href, external }) => (
            <a
              key={key}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={ROW_CLASS}
            >
              <span className="flex-[0_0_210px] font-heading text-[28px] leading-[1.25]">
                {t(name)}
              </span>
              <span className="flex-[1_1_380px] text-[17px] leading-[1.55] text-[#C9C9CF] text-pretty">
                {t(description)}
              </span>
              <span className="flex-[0_0_auto] text-base font-medium text-[#5FE3D8] underline underline-offset-[5px]">
                {t(link)}
                {external ? (
                  <>
                    <ArrowUpRightIcon />
                    <span className="sr-only"> {tSystem("opensInNewTab")}</span>
                  </>
                ) : (
                  <ArrowUpIcon />
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
