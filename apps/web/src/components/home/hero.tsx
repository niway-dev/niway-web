import { useTranslations } from "@niway-web/i18n";
import { buttonVariants, cn } from "@niway-web/web-ui";

import { ArrowDownIcon } from "./icons";
import { Stage } from "./stage/stage";

export function HomeHero() {
  const t = useTranslations("hero");

  return (
    <section className="px-[clamp(16px,3vw,32px)] pt-5">
      <div className="sheet mx-auto max-w-[1240px] px-[clamp(20px,6vw,90px)] pt-[clamp(40px,4.6vw,66px)] pb-0 text-center">
        <p className="mb-[clamp(14px,1.5vw,22px)] font-heading text-[clamp(17px,1.5vw,21px)] leading-[1.35] text-balance text-muted-foreground">
          {t("eyebrow")}
        </p>
        <h1 className="text-[clamp(40px,6.4vw,92px)] leading-[1.08] tracking-[-0.01em] text-balance">
          {t("title")}
        </h1>
        <p className="mx-auto mt-[clamp(20px,2.4vw,34px)] max-w-[880px] font-heading text-[clamp(20px,2vw,28px)] leading-[1.45] text-balance">
          {t("lead")}
        </p>
        <div className="mt-[clamp(28px,3vw,42px)] flex flex-wrap justify-center gap-x-[18px] gap-y-4">
          <a href="#contacto" className={cn(buttonVariants({ variant: "accent", size: "hero" }))}>
            {t("ctaPrimary")}
          </a>
          <a href="#lab" className={cn(buttonVariants({ variant: "raised", size: "hero" }))}>
            {t("ctaSecondary")}
            <ArrowDownIcon />
          </a>
        </div>
        <div aria-hidden="true" className="h-[clamp(352px,36.6vw,552px)]" />
      </div>
      <div className="relative mx-auto mt-[calc(-1*clamp(230px,28vw,430px))] max-w-[1040px] px-[clamp(14px,2vw,24px)] tracking-[-0.003em]">
        <Stage />
      </div>
    </section>
  );
}
