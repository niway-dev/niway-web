import { createFileRoute } from "@tanstack/react-router";
import { useTranslations } from "@niway-web/i18n";
import { Badge, Button, Card, CardContent } from "@niway-web/web-ui";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Database,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Rocket,
  Shield,
  Smartphone,
  StickyNote,
  Users,
  Laptop,
  Zap,
} from "lucide-react";

import { LanguageSwitcher } from "../components/language-switcher";
import { NiwayLogo, NiwayMark } from "../components/logo";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const CONTACT_EMAIL = "contact.niway@gmail.com";

const SERVICES = [
  {
    titleKey: "webTitle",
    descKey: "webDescription",
    icon: Laptop,
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    titleKey: "mobileTitle",
    descKey: "mobileDescription",
    icon: Smartphone,
    tags: ["React Native", "Flutter", "Swift"],
  },
  {
    titleKey: "backendTitle",
    descKey: "backendDescription",
    icon: Database,
    tags: ["Node.js", "PostgreSQL", "GraphQL"],
  },
  {
    titleKey: "cloudTitle",
    descKey: "cloudDescription",
    icon: Globe,
    tags: ["AWS", "Docker", "Kubernetes"],
  },
  {
    titleKey: "teamTitle",
    descKey: "teamDescription",
    icon: Users,
    tags: ["Agile", "Remote", "Flexible"],
  },
  {
    titleKey: "consultingTitle",
    descKey: "consultingDescription",
    icon: Shield,
    tags: ["Architecture", "Strategy", "Optimization"],
  },
] as const;

const PANEL_NAV = [
  { key: "navOverview", icon: LayoutDashboard },
  { key: "navProjects", icon: FolderKanban },
  { key: "navTeam", icon: Users },
  { key: "navCalendar", icon: Calendar },
  { key: "navNotes", icon: StickyNote },
] as const;

const PANEL_TABS = ["tabAll", "tabDiscovery", "tabDevelopment", "tabQa", "tabShipped"] as const;

const PROJECTS = [
  {
    client: "Northwind Retail",
    project: "Loyalty app",
    statusKey: "statusDevelopment",
    badge: "progress",
  },
  {
    client: "Andes Health",
    project: "Patient portal",
    statusKey: "statusDiscovery",
    badge: "info",
  },
  { client: "Fintra", project: "Finance dashboard", statusKey: "statusQa", badge: "warning" },
  {
    client: "Loop Logistics",
    project: "Route planner",
    statusKey: "statusShipped",
    badge: "success",
  },
] as const;

function BackgroundBlobs({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-brand-pink/25 blur-[90px]" />
      <div className="absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-brand-orange/20 blur-[100px]" />
      <div className="absolute bottom-[-10%] right-1/4 h-72 w-72 rounded-full bg-brand-teal/20 blur-[90px]" />
    </div>
  );
}

function HomePage() {
  const tNav = useTranslations("nav");
  const tHero = useTranslations("hero");
  const tPanel = useTranslations("panel");
  const tServices = useTranslations("services");
  const tWhy = useTranslations("why");
  const tCta = useTranslations("cta");
  const tFooter = useTranslations("footer");

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <NiwayLogo />
          <div className="hidden items-center gap-6 md:flex">
            <a
              href="#services"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("services")}
            </a>
            <a
              href="#process"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("process")}
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("contact")}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button size="sm" render={<a href="#contact" />}>
              {tNav("cta")}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <BackgroundBlobs />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
            <div className="space-y-8">
              <Badge
                variant="outline"
                className="border-brand-pink/30 px-4 py-1 text-sm text-brand-pink"
              >
                {tHero("badge")}
              </Badge>

              <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                {tHero("titleLine1")}
                <span className="mt-1 block bg-gradient-to-r from-brand-pink to-brand-orange bg-clip-text text-transparent">
                  {tHero("titleLine2")}
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                {tHero("subtitle")}
              </p>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                <Button size="lg" className="text-base" render={<a href="#contact" />}>
                  {tHero("ctaPrimary")} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base"
                  render={<a href="#process" />}
                >
                  {tHero("ctaSecondary")}
                </Button>
              </div>

              <ul className="grid gap-2.5 pt-4 sm:grid-cols-1">
                {(["trustDirect", "trustVisible", "trustOwnership"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-teal" />
                    {tHero(key)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating product panel */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl shadow-brand-pink/10">
                <div className="flex">
                  <aside className="hidden w-14 shrink-0 flex-col items-center gap-5 border-r border-border/60 bg-muted/40 py-5 sm:flex">
                    <NiwayMark className="h-6 w-6" />
                    {PANEL_NAV.map(({ key, icon: Icon }, i) => (
                      <Icon
                        key={key}
                        className={`h-4 w-4 ${i === 1 ? "text-brand-pink" : "text-muted-foreground"}`}
                      />
                    ))}
                  </aside>
                  <div className="min-w-0 flex-1 p-5">
                    <h3 className="mb-3 font-heading text-sm font-semibold">{tPanel("title")}</h3>
                    <div className="mb-4 flex gap-3 overflow-x-auto text-xs font-medium text-muted-foreground">
                      {PANEL_TABS.map((key, i) => (
                        <span
                          key={key}
                          className={
                            i === 0
                              ? "shrink-0 border-b-2 border-brand-pink pb-1 text-foreground"
                              : "shrink-0 pb-1"
                          }
                        >
                          {tPanel(key)}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {PROJECTS.map((p) => (
                        <div
                          key={p.client}
                          className="flex items-center justify-between gap-3 rounded-lg border border-border/50 p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-pink to-brand-orange text-xs font-semibold text-white">
                              {p.client.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium">{p.project}</div>
                              <div className="truncate text-xs text-muted-foreground">
                                {p.client}
                              </div>
                            </div>
                          </div>
                          <Badge variant={p.badge} className="shrink-0">
                            {tPanel(p.statusKey)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-pink to-brand-orange shadow-lg">
                <NiwayMark className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div id="services" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 space-y-4 text-center">
            <Badge variant="outline" className="text-sm">
              {tServices("badge")}
            </Badge>
            <h2 className="font-heading text-4xl font-bold md:text-5xl">{tServices("title")}</h2>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
              {tServices("subtitle")}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ titleKey, descKey, icon: Icon, tags }, i) => {
              const accents = [
                "text-brand-pink bg-brand-pink/10",
                "text-brand-orange bg-brand-orange/10",
                "text-brand-teal bg-brand-teal/10",
              ];
              const accent = accents[i % accents.length];
              return (
                <Card key={titleKey} className="border-2 transition-shadow hover:shadow-lg">
                  <CardContent className="space-y-4 p-8">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ${accent}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-semibold">{tServices(titleKey)}</h3>
                    <p className="leading-relaxed text-muted-foreground">{tServices(descKey)}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Why Niway */}
      <div id="process" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 space-y-4 text-center">
            <Badge variant="outline" className="text-sm">
              {tWhy("badge")}
            </Badge>
            <h2 className="font-heading text-4xl font-bold md:text-5xl">{tWhy("title")}</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2">
              <CardContent className="space-y-4 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-pink/10">
                  <Zap className="h-6 w-6 text-brand-pink" />
                </div>
                <h3 className="text-2xl font-semibold">{tWhy("processTitle")}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {tWhy("processDescription")}
                </p>
                <ul className="space-y-2 pt-2">
                  {(["processBullet1", "processBullet2", "processBullet3"] as const).map((key) => (
                    <li key={key} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-pink" />
                      <span className="text-sm">{tWhy(key)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="space-y-4 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-teal/10">
                  <Rocket className="h-6 w-6 text-brand-teal" />
                </div>
                <h3 className="text-2xl font-semibold">{tWhy("durableTitle")}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {tWhy("durableDescription")}
                </p>
                <ul className="space-y-2 pt-2">
                  {(["durableBullet1", "durableBullet2", "durableBullet3"] as const).map((key) => (
                    <li key={key} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                      <span className="text-sm">{tWhy(key)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div id="contact" className="relative scroll-mt-16 overflow-hidden">
        <BackgroundBlobs />
        <div className="container mx-auto px-4 py-20">
          <Card className="mx-auto max-w-4xl border-2 bg-card/80 backdrop-blur">
            <CardContent className="space-y-8 p-12 text-center md:p-16">
              <div className="space-y-4">
                <h2 className="font-heading text-4xl font-bold md:text-5xl">{tCta("title")}</h2>
                <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
                  {tCta("subtitle")}
                </p>
              </div>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="text-base"
                  render={<a href={`mailto:${CONTACT_EMAIL}`} />}
                >
                  {tCta("primary")} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base"
                  render={
                    <a
                      href="https://www.linkedin.com/company/106864455"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  {tCta("secondary")}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-6 pt-8 text-left md:grid-cols-3">
                <div className="space-y-2">
                  <div className="font-semibold">{tCta("email")}</div>
                  <div className="text-sm text-muted-foreground">{CONTACT_EMAIL}</div>
                </div>
                <div className="space-y-2">
                  <div className="font-semibold">{tCta("linkedin")}</div>
                  <div className="text-sm text-muted-foreground">linkedin.com/company/niway</div>
                </div>
                <div className="space-y-2">
                  <div className="font-semibold">{tCta("location")}</div>
                  <div className="text-sm text-muted-foreground">{tCta("locationValue")}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-muted/20">
        <div className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 grid gap-8 md:grid-cols-4">
              <div className="space-y-4">
                <NiwayLogo />
                <p className="text-sm text-muted-foreground">{tFooter("tagline")}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("servicesHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {SERVICES.slice(0, 4).map((s) => (
                    <li key={s.titleKey}>
                      <a href="#services" className="transition-colors hover:text-primary">
                        {tServices(s.titleKey)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("companyHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#process" className="transition-colors hover:text-primary">
                      {tFooter("linkProcess")}
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-primary">
                      {tFooter("linkContact")}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("connectHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="https://www.linkedin.com/company/106864455"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/60 pt-8 text-center text-sm text-muted-foreground">
              <p>{tFooter("copyright", { year: new Date().getFullYear() })}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
