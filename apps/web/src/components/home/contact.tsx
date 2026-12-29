import { lazy, Suspense } from "react";
import { useTranslations } from "@niway-web/i18n";
import { buttonVariants, cn } from "@niway-web/web-ui";

import { features } from "../../features";

const CONTACT_EMAIL = "contact@niway.dev";

const ContactForm = features.contactForm
  ? lazy(() => import("../contact-form").then((module) => ({ default: module.ContactForm })))
  : null;

function ContactIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="flex min-w-[min(280px,100%)] flex-[6_1_480px] flex-col">
      <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em] text-pretty">
        {title}
      </h2>
      <p className="mt-[18px] max-w-[560px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
        {lead}
      </p>
    </div>
  );
}

export function ContactSection() {
  const t = useTranslations("contact");
  const tContactForm = useTranslations("contactForm");
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    tContactForm("emailFallbackSubject"),
  )}`;

  return (
    <section
      id="contacto"
      className="scroll-mt-20 px-[clamp(16px,3vw,32px)] pb-[clamp(72px,8vw,120px)] [@media(max-width:820px)]:scroll-mt-[136px]"
    >
      <div className="sheet mx-auto box-border max-w-[1240px] px-[clamp(20px,5vw,76px)] py-[clamp(36px,5vw,76px)]">
        {ContactForm ? (
          <Suspense
            fallback={
              <div className="flex flex-wrap items-stretch gap-x-16 gap-y-10">
                <ContactIntro title={t("title")} lead={t("lead")} />
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        ) : (
          <div className="flex flex-wrap items-stretch gap-x-16 gap-y-10">
            <ContactIntro title={t("title")} lead={t("lead")} />
            <div className="flex min-w-[min(280px,100%)] flex-[4_1_320px] flex-col gap-5 box-border">
              <a
                href={mailtoHref}
                className={cn(buttonVariants({ variant: "accent", size: "hero" }), "self-start")}
              >
                {tContactForm("emailFallbackCta")}
              </a>
              <p className="mt-auto text-base leading-[1.6] text-[#3A3A3C]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium underline underline-offset-[5px] hover:text-[#C2184B]"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
