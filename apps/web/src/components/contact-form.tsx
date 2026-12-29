import { useRef, useState } from "react";
import { useLocale, useTranslations } from "@niway-web/i18n";
import { Button, Input, Label, Textarea } from "@niway-web/web-ui";

import type { SubmitLeadInput } from "../lead.schema";
import { isValidLeadEmail } from "../lead.email";
import { submitLead } from "../lead.functions";
import { Sketchpad, type SketchpadHandle } from "./home/sketchpad";

const CONTACT_EMAIL = "contact@niway.dev";

const FIELD_CLASS =
  "h-[42px] bg-white px-[14px] py-0 text-[14px] leading-[1.55] text-[#111111] md:text-[14px] [@media(max-width:820px)]:text-[16px]! border-[#E5E5E5] placeholder:text-[#757575] focus-visible:border-[#C2184B] focus-visible:ring-[3px] focus-visible:ring-[rgba(255,40,80,0.22)] aria-invalid:border-[#B3123F] aria-invalid:ring-0 aria-invalid:focus-visible:border-[#B3123F]";

const TEXTAREA_CLASS =
  "h-[260.5625px] resize-y bg-white px-3 py-2.5 text-[14px] leading-[1.55] text-[#111111] md:text-[14px] [@media(max-width:820px)]:text-[16px]! border-[#E5E5E5] placeholder:text-[#757575] focus-visible:border-[#C2184B] focus-visible:ring-[3px] focus-visible:ring-[rgba(255,40,80,0.22)] aria-invalid:border-[#B3123F] aria-invalid:ring-0 aria-invalid:focus-visible:border-[#B3123F]";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  email: boolean;
  idea: boolean;
}

function SubmitArrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="ml-[0.15em] inline h-[0.8em] w-[0.8em] align-[-0.06em] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
    >
      <path d="M3 10 H17 M11.5 4.5 L17 10 L11.5 15.5" />
    </svg>
  );
}

export function ContactForm() {
  const t = useTranslations("contactForm");
  const tContact = useTranslations("contact");
  const locale = useLocale();

  const [email, setEmail] = useState("");
  const [idea, setIdea] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({ email: false, idea: false });
  const [status, setStatus] = useState<Status>("idle");

  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const ideaRef = useRef<HTMLTextAreaElement>(null);
  const sketchpadRef = useRef<SketchpadHandle>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const niwayRef = String(new FormData(form).get("niwayRef") ?? "");
    const emailValue = email.trim();
    const ideaValue = idea.trim();
    const pad = sketchpadRef.current;
    const hasDrawing = pad !== null && !pad.isEmpty();

    const nextErrors: FieldErrors = {
      email: !isValidLeadEmail(emailValue),
      idea: ideaValue.length === 0 && !hasDrawing,
    };

    if (nextErrors.email || nextErrors.idea) {
      setErrors(nextErrors);
      setStatus("idle");
      if (nextErrors.email) emailRef.current?.focus();
      else ideaRef.current?.focus();
      return;
    }

    setErrors({ email: false, idea: false });
    setStatus("submitting");
    const sketch = hasDrawing ? (pad?.toPng() ?? undefined) : undefined;

    try {
      const data: SubmitLeadInput = {
        email: emailValue,
        idea: ideaValue || undefined,
        sketch,
        locale,
        niwayRef,
      };
      await submitLead({ data });
      setStatus("success");
      setEmail("");
      setIdea("");
      sketchpadRef.current?.reset();
      formRef.current?.reset();
    } catch (error) {
      console.error("[contact-form] submit failed:", error);
      setStatus("error");
    }
  }

  const errorClass = "text-[13px] leading-[1.55] text-[#B3123F]";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="flex flex-wrap items-stretch gap-x-16 gap-y-10"
    >
      <div className="flex min-w-[min(280px,100%)] flex-[6_1_480px] flex-col">
        <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em] text-pretty">
          {tContact("title")}
        </h2>
        <p className="mt-[18px] max-w-[560px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
          {tContact("lead")}
        </p>
        <Sketchpad ref={sketchpadRef} />
      </div>

      <div className="flex min-w-[min(280px,100%)] flex-[4_1_320px] flex-col gap-5 box-border bg-white px-0 py-1.5">
        <div className="grid gap-1.5">
          <Label
            htmlFor="contact-email"
            className="text-[13px] leading-[1.55] font-medium text-[#111111]"
          >
            {t("emailLabel")}
          </Label>
          <Input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((current) => ({ ...current, email: false }));
            }}
            maxLength={200}
            placeholder={t("emailPlaceholder")}
            className={FIELD_CLASS}
            aria-invalid={errors.email || undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className={errorClass}>
              {t("emailError")}
            </p>
          )}
        </div>

        <div className="grid gap-1.5">
          <Label
            htmlFor="contact-idea"
            className="text-[13px] leading-[1.55] font-medium text-[#1E1E1E]"
          >
            {t("ideaLabel")}
          </Label>
          <Textarea
            ref={ideaRef}
            id="contact-idea"
            name="idea"
            rows={11}
            value={idea}
            onChange={(event) => {
              setIdea(event.target.value);
              if (errors.idea) setErrors((current) => ({ ...current, idea: false }));
            }}
            maxLength={4000}
            placeholder={t("ideaPlaceholder")}
            className={TEXTAREA_CLASS}
            aria-invalid={errors.idea || undefined}
            aria-describedby={errors.idea ? "contact-idea-error" : undefined}
          />
          {errors.idea && (
            <p id="contact-idea-error" role="alert" className={errorClass}>
              {t("ideaError")}
            </p>
          )}
        </div>

        <div className="self-start">
          <Button type="submit" variant="accent" size="hero" disabled={status === "submitting"}>
            {status === "submitting" ? (
              t("submitting")
            ) : (
              <>
                {t("submit")}
                <SubmitArrow />
              </>
            )}
          </Button>
        </div>

        <div role="status" className="font-heading text-[20px] leading-[1.4]">
          {status === "success" && <p className="mt-1">{t("success")}</p>}
          {status === "error" && <p className="mt-1 text-[#B3123F]">{t("error")}</p>}
        </div>

        <p className="mt-auto text-base leading-[1.6] text-[#3A3A3C]">
          {t("preferEmail")}{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium underline underline-offset-[5px] hover:text-[#C2184B]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>

        <div aria-hidden="true" className="sr-only">
          <input type="text" name="niwayRef" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
    </form>
  );
}
