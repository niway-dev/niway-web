import { useTranslations } from "@niway-web/i18n";

const STEPS = [
  { step: 1, title: "step1Title", description: "step1Description" },
  { step: 2, title: "step2Title", description: "step2Description" },
  { step: 3, title: "step3Title", description: "step3Description" },
  { step: 4, title: "step4Title", description: "step4Description" },
  { step: 5, title: "step5Title", description: "step5Description" },
] as const;

export function ProcessSection() {
  const t = useTranslations("process");

  return (
    <section
      id="proceso"
      className="scroll-mt-[76px] px-[clamp(16px,3vw,32px)] py-[clamp(40px,5vw,72px)] [@media(max-width:820px)]:scroll-mt-[136px]"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="mb-9 text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em]">
          {t("title")}
        </h2>
        <ol className="slab grid list-none grid-cols-[repeat(auto-fit,minmax(min(226px,100%),1fr))] p-0">
          {STEPS.map(({ step, title, description }, index) => (
            <li
              key={step}
              className={`min-w-0 px-[26px] pt-[30px] pb-[34px] ${index > 0 ? "tear" : ""}`}
            >
              <span
                aria-hidden="true"
                className="block font-heading text-[46px] leading-none text-[#D6285E]"
              >
                {step}
              </span>
              <h3 className="mt-[22px] mb-2 text-[24px] leading-[1.25] tracking-normal">
                {t(title)}
              </h3>
              <p className="text-base leading-[1.55] text-[#3A3A3C] text-pretty">
                {t(description)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
