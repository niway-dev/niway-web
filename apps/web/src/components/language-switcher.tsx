import { useRouter } from "@tanstack/react-router";
import { useLocale, useSetLocale, useTranslations, type Locale } from "@niway-web/i18n";
import { Button } from "@niway-web/web-ui";

const LOCALES: Locale[] = ["en", "es"];

export function LanguageSwitcher() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const t = useTranslations("language");
  const router = useRouter();

  function handleChange(next: Locale) {
    if (next === locale) return;
    setLocale(next);
    router.invalidate();
  }

  return (
    <div className="flex items-center gap-0.5" aria-label={t("label")}>
      {LOCALES.map((code) => (
        <Button
          key={code}
          type="button"
          variant={code === locale ? "secondary" : "ghost"}
          size="xs"
          aria-pressed={code === locale}
          onClick={() => handleChange(code)}
        >
          {code.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
