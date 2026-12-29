import { useState } from "react";
import { useLocale, useTranslations } from "@niway-web/i18n";
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@niway-web/web-ui";
import { Loader2 } from "lucide-react";

import { submitLead } from "../lead.functions";

type Status = "idle" | "submitting" | "success" | "error";

const PROJECT_TYPES = ["new", "existing", "team", "consulting", "unsure"] as const;
const TIMELINES = ["asap", "1-3m", "3-6m", "exploring"] as const;

const PROJECT_TYPE_LABEL_KEY = {
  new: "typeNew",
  existing: "typeExisting",
  team: "typeTeam",
  consulting: "typeConsulting",
  unsure: "typeUnsure",
} as const;

const TIMELINE_LABEL_KEY = {
  asap: "timelineAsap",
  "1-3m": "timeline1to3",
  "3-6m": "timeline3to6",
  exploring: "timelineExploring",
} as const;

export function ContactForm() {
  const t = useTranslations("contactForm");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number] | "">("");
  const [timeline, setTimeline] = useState<(typeof TIMELINES)[number] | "">("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("submitting");

    try {
      await submitLead({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          company: String(form.get("company") ?? "") || undefined,
          projectType: projectType as (typeof PROJECT_TYPES)[number],
          description: String(form.get("description") ?? ""),
          timeline: timeline as (typeof TIMELINES)[number],
          budget: String(form.get("budget") ?? "") || undefined,
          locale,
        },
      });
      setStatus("success");
      event.currentTarget.reset();
      setProjectType("");
      setTimeline("");
    } catch (error) {
      console.error("[contact-form] submit failed:", error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-brand-teal/30 bg-brand-teal/5 p-6 text-center">
        <p className="text-sm font-medium">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">{t("nameLabel")}</Label>
          <Input
            id="name"
            name="name"
            required
            maxLength={200}
            placeholder={t("namePlaceholder")}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">{t("emailLabel")}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t("emailPlaceholder")}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="company">
          {t("companyLabel")}{" "}
          <span className="font-normal text-muted-foreground">({t("companyNote")})</span>
        </Label>
        <Input id="company" name="company" maxLength={200} placeholder={t("companyPlaceholder")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="projectType">{t("typeLabel")}</Label>
          <Select
            value={projectType}
            onValueChange={(value) => setProjectType(value as (typeof PROJECT_TYPES)[number])}
          >
            <SelectTrigger id="projectType" className="w-full">
              <SelectValue>
                {(value: (typeof PROJECT_TYPES)[number] | null) =>
                  value ? t(PROJECT_TYPE_LABEL_KEY[value]) : t("typePlaceholder")
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {PROJECT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {t(PROJECT_TYPE_LABEL_KEY[type])}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="timeline">{t("timelineLabel")}</Label>
          <Select
            value={timeline}
            onValueChange={(value) => setTimeline(value as (typeof TIMELINES)[number])}
          >
            <SelectTrigger id="timeline" className="w-full">
              <SelectValue>
                {(value: (typeof TIMELINES)[number] | null) =>
                  value ? t(TIMELINE_LABEL_KEY[value]) : t("timelinePlaceholder")
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asap">{t("timelineAsap")}</SelectItem>
              <SelectItem value="1-3m">{t("timeline1to3")}</SelectItem>
              <SelectItem value="3-6m">{t("timeline3to6")}</SelectItem>
              <SelectItem value="exploring">{t("timelineExploring")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">{t("descriptionLabel")}</Label>
        <Textarea
          id="description"
          name="description"
          required
          minLength={10}
          maxLength={4000}
          rows={4}
          placeholder={t("descriptionPlaceholder")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="budget">{t("budgetLabel")}</Label>
        <Input id="budget" name="budget" maxLength={200} placeholder={t("budgetPlaceholder")} />
        <p className="text-xs text-muted-foreground">{t("budgetNote")}</p>
      </div>

      {status === "error" && <p className="text-sm text-destructive">{t("error")}</p>}

      <div className="space-y-3 pt-2">
        <Button
          type="submit"
          size="lg"
          className="w-full text-base"
          disabled={status === "submitting" || !projectType || !timeline}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="mr-1 h-4 w-4 animate-spin" /> {t("submitting")}
            </>
          ) : (
            t("submit")
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">{t("privacyNote")}</p>
      </div>
    </form>
  );
}
