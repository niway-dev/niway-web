import { useRouter } from "@tanstack/react-router";
import { useLocale, useSetLocale, useTranslations, type Locale } from "@niway-web/i18n";

const LOCALES: Locale[] = ["en", "es"];

const ITEM_CLASS =
  "px-2 py-2.5 font-heading text-[18px] underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E]";

export function LanguageSwitcher() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const t = useTranslations("language");
  const router = useRouter();

  function handleChange(next: Locale) {
    if (next === locale) return;
    setLocale(next);
    // `sync` waits for the loaders before recomputing head, so the title and
    // description switch with the visible copy.
    void router.invalidate({ sync: true }).catch((error: unknown) => {
      console.error("[i18n] locale revalidation failed:", error);
    });
  }

  return (
    <div className="flex items-center" role="group" aria-label={t("label")}>
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${code.toUpperCase()} – ${t(code)}`}
          aria-pressed={code === locale}
          onClick={() => handleChange(code)}
          className={
            code === locale
              ? `${ITEM_CLASS} text-foreground underline decoration-2`
              : `${ITEM_CLASS} text-[#5F5F64] hover:text-foreground`
          }
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
