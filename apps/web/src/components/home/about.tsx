import { useTranslations } from "@niway-web/i18n";

const WAYS = [
  { title: "way1Title", description: "way1Description" },
  { title: "way2Title", description: "way2Description" },
  { title: "way3Title", description: "way3Description" },
] as const;

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section
      id="nosotros"
      className="mx-auto box-border max-w-[1304px] scroll-mt-[76px] px-8 pt-[clamp(72px,8vw,120px)] pb-[clamp(64px,7vw,104px)] [@media(max-width:820px)]:scroll-mt-[136px]"
    >
      <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em]">
        {t("title")}
      </h2>
      <p className="mt-6 max-w-[620px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
        {t("bio1")}
      </p>
      <p className="mt-4 max-w-[620px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
        {t("bio2")}
      </p>
      <div
        id="ways"
        className="mt-10 scroll-mt-20 border-t border-[#C6C6C6] pt-[30px] shadow-[inset_0_1px_0_#FFFFFF] [@media(max-width:820px)]:scroll-mt-[136px]"
      >
        <h3 className="text-[30px] leading-[1.25] tracking-normal">{t("waysTitle")}</h3>
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(190px,100%),1fr))] gap-x-9 gap-y-7">
          {WAYS.map(({ title, description }) => (
            <div key={title}>
              <h4 className="mb-1.5 text-[22px] leading-[1.3] tracking-normal">{t(title)}</h4>
              <p className="text-base leading-[1.55] text-[#3A3A3C] text-pretty">
                {t(description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
