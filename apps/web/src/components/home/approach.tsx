import { useTranslations } from "@niway-web/i18n";

const ITEMS = [
  { title: "item1Title", description: "item1Description" },
  { title: "item2Title", description: "item2Description" },
  { title: "item3Title", description: "item3Description" },
  { title: "item4Title", description: "item4Description" },
] as const;

export function ApproachSection() {
  const t = useTranslations("approach");

  return (
    <section className="mx-auto box-border max-w-[1304px] px-8 py-[clamp(64px,7vw,104px)]">
      <div className="flex flex-wrap items-start gap-x-20 gap-y-12">
        <div className="min-w-[min(300px,100%)] flex-[1_1_400px]">
          <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em]">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-[460px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
            {t("lead")}
          </p>
        </div>
        <div className="grid min-w-[min(300px,100%)] flex-[1_1_560px] grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-11 gap-y-9">
          {ITEMS.map(({ title, description }) => (
            <div key={title}>
              <h3 className="mb-2 text-[24px] leading-[1.25] tracking-normal">{t(title)}</h3>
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
