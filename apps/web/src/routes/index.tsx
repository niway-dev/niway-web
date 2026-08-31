import { createFileRoute } from "@tanstack/react-router";
import { useTranslations } from "@niway-web/i18n";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@niway-web/web-ui";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cloud,
  CheckCircle2,
  Database,
  Github,
  Handshake,
  KeyRound,
  Laptop,
  Lightbulb,
  MessageSquare,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";

import { ContactForm } from "../components/contact-form";
import { LanguageSwitcher } from "../components/language-switcher";
import { NiwayLogo, NiwayMark } from "../components/logo";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const CONTACT_EMAIL = "contact@niway.dev";

const SERVICES = [
  {
    key: "web",
    icon: Laptop,
    tags: ["TypeScript", "TanStack Start", "React", "Tailwind 4", "Cloudflare"],
  },
  {
    key: "mobile",
    icon: Smartphone,
    tags: ["React Native", "Kotlin Multiplatform", "Swift", "Expo"],
  },
  {
    key: "backend",
    icon: Database,
    tags: ["oRPC", "Drizzle", "PostgreSQL", "Neon", "Better Auth", "NestJS"],
  },
  { key: "infra", icon: Cloud, tags: ["Cloudflare Workers", "R2", "Turborepo", "Bun", "AWS"] },
  { key: "desktop", icon: Monitor, tags: ["Electron", "FFmpeg", "Whisper", "Node.js"] },
  { key: "team", icon: Handshake, tags: ["Architecture", "Audits", "Migrations", "Mentorship"] },
] as const;

const STACK_ROWS = [
  "language",
  "web",
  "mobile",
  "api",
  "data",
  "auth",
  "infra",
  "monorepo",
  "arch",
] as const;

const PROCESS_STEPS = ["step1", "step2", "step3", "step4", "step5"] as const;

const WHY_CARDS = [
  { key: "card1", icon: MessageSquare, iconBg: "bg-brand-pink/10", iconColor: "text-brand-pink" },
  { key: "card2", icon: Sparkles, iconBg: "bg-brand-orange/10", iconColor: "text-brand-orange" },
  { key: "card3", icon: ShieldCheck, iconBg: "bg-brand-teal/10", iconColor: "text-brand-teal" },
  { key: "card4", icon: KeyRound, iconBg: "bg-brand-violet/10", iconColor: "text-brand-violet" },
] as const;

const LAB_PRODUCTS = [
  { key: "laqi", href: "https://www.npmjs.com/package/laqi" },
  { key: "tapuy", href: "https://tapuy.dev" },
  { key: "rakoi", href: "https://rakoi.app" },
] as const;

const WORK_MODES = [
  { key: "fixed", icon: Briefcase },
  { key: "dedicated", icon: Users },
  { key: "consulting", icon: Lightbulb },
] as const;

const FAQ_ITEMS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const;

const PANEL_TASKS = [
  { key: "task1", statusKey: "statusShipped", badge: "success" },
  { key: "task2", statusKey: "statusBuilding", badge: "progress" },
  { key: "task3", statusKey: "statusReview", badge: "warning" },
  { key: "task4", statusKey: "statusDiscovery", badge: "info" },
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

function SectionHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl space-y-4 text-center">
      <Badge variant="outline" className="text-sm">
        {badge}
      </Badge>
      <h2 className="font-heading text-4xl font-bold md:text-5xl">{title}</h2>
      {subtitle && <p className="text-xl text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function HomePage() {
  const tNav = useTranslations("nav");
  const tHero = useTranslations("hero");
  const tPanel = useTranslations("panel");
  const tContext = useTranslations("context");
  const tServices = useTranslations("services");
  const tStack = useTranslations("stack");
  const tProcess = useTranslations("process");
  const tWhy = useTranslations("why");
  const tTeam = useTranslations("team");
  const tLab = useTranslations("lab");
  const tModes = useTranslations("modes");
  const tFaq = useTranslations("faq");
  const tCta = useTranslations("cta");
  const tContactForm = useTranslations("contactForm");
  const tFooter = useTranslations("footer");

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <NiwayLogo />
          <div className="hidden items-center gap-6 lg:flex">
            <a
              href="#services"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("services")}
            </a>
            <a
              href="#stack"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("stack")}
            </a>
            <a
              href="#process"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("process")}
            </a>
            <a
              href="#team"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("team")}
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
              <p className="text-sm text-muted-foreground">{tHero("responseNote")}</p>

              <ul className="grid gap-2.5 pt-2">
                {(["trustDirect", "trustVisible", "trustOwnership"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-teal" />
                    {tHero(key)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating sprint-board panel — generic, no invented clients */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl shadow-brand-pink/10">
                <div className="flex items-center gap-2 border-b border-border/60 px-5 py-4">
                  <NiwayMark className="h-5 w-5" />
                  <h3 className="font-heading text-sm font-semibold">{tPanel("title")}</h3>
                </div>
                <div className="space-y-2 p-5">
                  {PANEL_TASKS.map((task) => (
                    <div
                      key={task.key}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border/50 p-3"
                    >
                      <span className="truncate text-sm font-medium">{tPanel(task.key)}</span>
                      <Badge variant={task.badge} className="shrink-0">
                        {tPanel(task.statusKey)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-pink to-brand-orange shadow-lg">
                <NiwayMark className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Context strip */}
      <div className="border-y border-border/60 bg-muted/20">
        <div className="container mx-auto grid gap-8 px-4 py-12 sm:grid-cols-3">
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-brand-pink">{tContext("teamLabel")}</div>
            <p className="text-sm text-muted-foreground">{tContext("teamText")}</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-brand-orange">{tContext("baseLabel")}</div>
            <p className="text-sm text-muted-foreground">{tContext("baseText")}</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-brand-teal">{tContext("labLabel")}</div>
            <p className="text-sm text-muted-foreground">{tContext("labText")}</p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div id="services" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            badge={tServices("badge")}
            title={tServices("title")}
            subtitle={tServices("subtitle")}
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ key, icon: Icon, tags }, i) => {
              const accents = [
                "text-brand-pink bg-brand-pink/10",
                "text-brand-orange bg-brand-orange/10",
                "text-brand-teal bg-brand-teal/10",
              ];
              const accent = accents[i % accents.length];
              return (
                <Card key={key} className="border-2 transition-shadow hover:shadow-lg">
                  <CardContent className="space-y-4 p-8">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ${accent}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-semibold">
                      {tServices(`${key}Title` as "webTitle")}
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {tServices(`${key}Description` as "webDescription")}
                    </p>
                    <ul className="space-y-1.5 pt-1 text-sm text-muted-foreground">
                      {([1, 2, 3, 4] as const).map((n) => (
                        <li key={n} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                          {tServices(`${key}Bullet${n}` as "webBullet1")}
                        </li>
                      ))}
                    </ul>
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

      {/* Stack */}
      <div id="stack" className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <SectionHeader
              badge={tStack("badge")}
              title={tStack("title")}
              subtitle={tStack("subtitle")}
            />

            <Card className="border-2">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-32">{tStack("colLayer")}</TableHead>
                      <TableHead>{tStack("colTools")}</TableHead>
                      <TableHead className="hidden md:table-cell">{tStack("colWhy")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {STACK_ROWS.map((row) => (
                      <TableRow key={row}>
                        <TableCell className="whitespace-nowrap font-medium">
                          {tStack(`row${capitalize(row)}Label` as "rowLanguageLabel")}
                        </TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">
                          {tStack(`row${capitalize(row)}Tools` as "rowLanguageTools")}
                        </TableCell>
                        <TableCell className="hidden whitespace-normal text-muted-foreground md:table-cell">
                          {tStack(`row${capitalize(row)}Why` as "rowLanguageWhy")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {tStack("closingNote")}
            </p>
          </div>
        </div>
      </div>

      {/* Process */}
      <div id="process" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            badge={tProcess("badge")}
            title={tProcess("title")}
            subtitle={tProcess("subtitle")}
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((step) => (
              <Card key={step} className="border-2">
                <CardContent className="space-y-2 p-6">
                  <h3 className="font-heading text-lg font-semibold">
                    {tProcess(`${step}Title` as "step1Title")}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {tProcess(`${step}Description` as "step1Description")}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Why Niway */}
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader badge={tWhy("badge")} title={tWhy("title")} />

          <div className="grid gap-6 md:grid-cols-2">
            {WHY_CARDS.map(({ key, icon: Icon, iconBg, iconColor }) => (
              <Card key={key} className="border-2">
                <CardContent className="space-y-4 p-8">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${iconBg}`}
                  >
                    <Icon className={`h-6 w-6 ${iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-semibold">{tWhy(`${key}Title` as "card1Title")}</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {tWhy(`${key}Description` as "card1Description")}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div id="team" className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto scroll-mt-16 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              badge={tTeam("badge")}
              title={tTeam("title")}
              subtitle={tTeam("subtitle")}
            />

            <Card className="border-2">
              <CardContent className="space-y-4 p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-semibold">{tTeam("founderName")}</h3>
                    <p className="text-sm text-brand-pink">{tTeam("founderRole")}</p>
                  </div>
                  <a
                    href="https://github.com/csdev19"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Github className="h-4 w-4" />
                    {tTeam("founderLink")}
                  </a>
                </div>
                <p className="leading-relaxed text-muted-foreground">{tTeam("founderBio")}</p>
              </CardContent>
            </Card>

            <p className="mt-6 text-center leading-relaxed text-muted-foreground">
              {tTeam("networkText")}
            </p>
          </div>
        </div>
      </div>

      {/* Lab */}
      <div id="lab" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeader badge={tLab("badge")} title={tLab("title")} subtitle={tLab("subtitle")} />

          <div className="grid gap-6 sm:grid-cols-3">
            {LAB_PRODUCTS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card className="h-full border-2 transition-shadow group-hover:shadow-lg">
                  <CardContent className="space-y-2 p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">{tLab(`${key}Name` as "laqiName")}</h3>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand-pink" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tLab(`${key}Description` as "laqiDescription")}
                    </p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">{tLab("closingNote")}</p>
        </div>
      </div>

      {/* Work modes */}
      <div className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <SectionHeader badge={tModes("badge")} title={tModes("title")} />

            <div className="grid gap-6 md:grid-cols-3">
              {WORK_MODES.map(({ key, icon: Icon }) => (
                <Card key={key} className="border-2">
                  <CardContent className="space-y-3 p-6">
                    <Icon className="h-6 w-6 text-brand-pink" />
                    <h3 className="text-xl font-semibold">
                      {tModes(`${key}Title` as "fixedTitle")}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tModes(`${key}Description` as "fixedDescription")}
                    </p>
                    <p className="text-sm font-medium text-brand-teal">
                      {tModes(`${key}Start` as "fixedStart")}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              {tModes("pricingNote")}
            </p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeader badge={tFaq("badge")} title={tFaq("title")} />
          <Accordion multiple>
            {FAQ_ITEMS.map((key) => (
              <AccordionItem key={key} value={key}>
                <AccordionTrigger className="text-base">{tFaq(`${key}` as "q1")}</AccordionTrigger>
                <AccordionContent>{tFaq(`a${key.slice(1)}` as "a1")}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* CTA + contact form */}
      <div id="contact" className="relative scroll-mt-16 overflow-hidden">
        <BackgroundBlobs />
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-heading text-4xl font-bold md:text-5xl">{tCta("title")}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{tCta("subtitle")}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{tCta("email")}</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{tCta("linkedin")}</div>
                  <a
                    href="https://www.linkedin.com/company/106864455"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    linkedin.com/company/niway
                  </a>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{tCta("location")}</div>
                  <div className="text-sm text-muted-foreground">{tCta("locationValue")}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{tCta("responseTime")}</div>
                  <div className="text-sm text-muted-foreground">{tCta("responseTimeValue")}</div>
                </div>
              </div>
            </div>

            <Card className="border-2 bg-card/90 backdrop-blur">
              <CardContent className="space-y-1 p-6">
                <h3 className="font-heading text-xl font-semibold">{tContactForm("title")}</h3>
                <p className="pb-3 text-sm text-muted-foreground">{tContactForm("subtitle")}</p>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 grid gap-8 md:grid-cols-4">
              <div className="space-y-3">
                <NiwayLogo />
                <p className="text-sm text-muted-foreground">{tFooter("tagline")}</p>
                <p className="text-xs text-muted-foreground/70">{tFooter("etymology")}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("servicesHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {(
                    ["linkWeb", "linkMobile", "linkBackend", "linkInfra", "linkTeamAug"] as const
                  ).map((key) => (
                    <li key={key}>
                      <a href="#services" className="transition-colors hover:text-primary">
                        {tFooter(key)}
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
                    <a href="#stack" className="transition-colors hover:text-primary">
                      {tFooter("linkStack")}
                    </a>
                  </li>
                  <li>
                    <a href="#team" className="transition-colors hover:text-primary">
                      {tFooter("linkTeamPage")}
                    </a>
                  </li>
                  <li>
                    <a href="#lab" className="transition-colors hover:text-primary">
                      {tFooter("linkLab")}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("contactHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="transition-colors hover:text-primary"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </li>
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
                  <li>Lima, Perú</li>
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

function capitalize<T extends string>(value: T): Capitalize<T> {
  return (value.charAt(0).toUpperCase() + value.slice(1)) as Capitalize<T>;
}
