import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
  Ban,
  Briefcase,
  Cloud,
  Compass,
  Database,
  Github,
  Handshake,
  KeyRound,
  Laptop,
  Layers,
  Lightbulb,
  MessageSquare,
  Monitor,
  Puzzle,
  Scale,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";

import { ArchitectureDiagram } from "../components/architecture-diagram";
import { ArchitectureGallery } from "../components/architecture-gallery";
import { ContactForm } from "../components/contact-form";
import { features } from "../features";
import { LanguageSwitcher } from "../components/language-switcher";
import { NiwayLogo } from "../components/logo";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const CONTACT_EMAIL = "contact@niway.dev";

const WHAT_WE_DO = [
  { key: "web", icon: Laptop },
  { key: "mobile", icon: Smartphone },
  { key: "desktop", icon: Monitor },
  { key: "backend", icon: Database },
] as const;

const SERVICES = [
  {
    key: "web",
    icon: Laptop,
    tags: ["React", "TypeScript", "TanStack Start", "Tailwind", "Cloudflare"],
  },
  { key: "mobile", icon: Smartphone, tags: ["React Native", "Kotlin", "Swift", "Expo"] },
  { key: "desktop", icon: Monitor, tags: ["Electron", "React", "Node.js", "FFmpeg"] },
  {
    key: "backend",
    icon: Database,
    tags: ["PostgreSQL", "Drizzle", "oRPC", "Better Auth", "NestJS"],
  },
  { key: "infra", icon: Cloud, tags: ["Cloudflare", "AWS", "R2", "Queues", "CI/CD"] },
  {
    key: "reinforcement",
    icon: Handshake,
    tags: ["Architecture", "Audits", "Migrations", "Mentoring"],
  },
] as const;

const DIFFERENCE_CARDS = [
  { key: "card1", icon: Scale, iconBg: "bg-brand-pink/10", iconColor: "text-brand-pink" },
  { key: "card2", icon: Puzzle, iconBg: "bg-brand-orange/10", iconColor: "text-brand-orange" },
  { key: "card3", icon: KeyRound, iconBg: "bg-brand-teal/10", iconColor: "text-brand-teal" },
  { key: "card4", icon: Ban, iconBg: "bg-brand-violet/10", iconColor: "text-brand-violet" },
] as const;

const STACK_ROWS = ["language", "web", "mobile", "backend", "infra", "tooling"] as const;

const PROCESS_STEPS = ["step1", "step2", "step3", "step4", "step5"] as const;

const WHY_CARDS = [
  { key: "card1", icon: MessageSquare, iconBg: "bg-brand-pink/10", iconColor: "text-brand-pink" },
  { key: "card2", icon: Layers, iconBg: "bg-brand-orange/10", iconColor: "text-brand-orange" },
  { key: "card3", icon: ShieldCheck, iconBg: "bg-brand-teal/10", iconColor: "text-brand-teal" },
  { key: "card4", icon: Compass, iconBg: "bg-brand-violet/10", iconColor: "text-brand-violet" },
] as const;

// Rikuchiy has no public URL yet — rendered as a plain card, not a link.
const LAB_PRODUCTS = [
  { key: "wachiman", href: "https://github.com/niway-dev/wachiman" },
  { key: "laqi", href: "https://www.npmjs.com/package/laqi" },
  { key: "kaipu", href: "https://kaipu.app" },
  { key: "yui", href: "https://askyui.app" },
] as const;

const FOUNDER_STACK = [
  "TypeScript",
  "React",
  "TanStack",
  "React Native",
  "Electron",
  "Cloudflare",
  "PostgreSQL",
] as const;

const WORK_MODES = [
  { key: "project", icon: Briefcase },
  { key: "team", icon: Users },
  { key: "consulting", icon: Lightbulb },
] as const;

const FAQ_ITEMS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"] as const;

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
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl space-y-4 text-center">
      <Badge variant="outline" className="text-sm">
        {eyebrow}
      </Badge>
      <h2 className="font-heading text-4xl font-bold md:text-5xl">{title}</h2>
      {subtitle && <p className="text-xl text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function HomePage() {
  const [isArchitectureExpanded, setIsArchitectureExpanded] = useState(false);
  const tNav = useTranslations("nav");
  const tHero = useTranslations("hero");
  const tWhatWeDo = useTranslations("whatWeDo");
  const tServices = useTranslations("services");
  const tDifference = useTranslations("difference");
  const tStack = useTranslations("stack");
  const tProcess = useTranslations("process");
  const tWhy = useTranslations("why");
  const tAbout = useTranslations("about");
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
              href="#architecture"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("architecture")}
            </a>
            <a
              href="#process"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("process")}
            </a>
            <a
              href="#lab"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("lab")}
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {tNav("about")}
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
          <div
            className={`grid gap-12 lg:items-center lg:gap-10 xl:gap-16 ${isArchitectureExpanded ? "grid-cols-1" : "lg:grid-cols-[1.05fr_0.95fr]"}`}
          >
            <div
              className={`space-y-7 ${isArchitectureExpanded ? "hidden" : "animate-in fade-in-0 slide-in-from-left-3 duration-500 motion-reduce:animate-none"}`}
            >
              <Badge
                variant="outline"
                className="border-brand-pink/30 px-4 py-1 text-sm text-brand-pink"
              >
                {tHero("eyebrow")}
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

              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground/80">
                {tHero("capabilityLine")}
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
            </div>

            <ArchitectureGallery
              expanded={isArchitectureExpanded}
              onExpandedChange={setIsArchitectureExpanded}
            />
          </div>
        </div>
      </div>

      {/* What we do — one team, different surfaces */}
      <div className="border-y border-border/60 bg-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
              <Badge variant="outline" className="text-sm">
                {tWhatWeDo("eyebrow")}
              </Badge>
              <h2 className="font-heading text-3xl font-bold md:text-4xl">{tWhatWeDo("title")}</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHAT_WE_DO.map(({ key, icon: Icon }) => (
                <div key={key} className="space-y-2">
                  <Icon className="h-5 w-5 text-brand-pink" />
                  <div className="text-sm font-semibold">
                    {tWhatWeDo(`${key}Label` as "webLabel")}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {tWhatWeDo(`${key}Text` as "webText")}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              {tWhatWeDo("closingNote")}
            </p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div id="services" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow={tServices("eyebrow")}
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
                    <div>
                      <h3 className="text-2xl font-semibold">
                        {tServices(`${key}Title` as "webTitle")}
                      </h3>
                      <p className="text-sm font-medium text-brand-pink">
                        {tServices(`${key}Hook` as "webHook")}
                      </p>
                    </div>
                    <p className="leading-relaxed text-muted-foreground">
                      {tServices(`${key}Description` as "webDescription")}
                    </p>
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

      {/* The Niway difference */}
      <div className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              eyebrow={tDifference("eyebrow")}
              title={tDifference("title")}
              subtitle={tDifference("subtitle")}
            />

            <div className="grid gap-6 md:grid-cols-2">
              {DIFFERENCE_CARDS.map(({ key, icon: Icon, iconBg, iconColor }) => (
                <Card key={key} className="border-2">
                  <CardContent className="space-y-4 p-8">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${iconBg}`}
                    >
                      <Icon className={`h-6 w-6 ${iconColor}`} />
                    </div>
                    <h3 className="text-2xl font-semibold">
                      {tDifference(`${key}Title` as "card1Title")}
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {tDifference(`${key}Description` as "card1Description")}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stack */}
      <div id="stack" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow={tStack("eyebrow")}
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
          <p className="mt-6 text-center text-sm text-muted-foreground">{tStack("closingNote")}</p>
        </div>
      </div>

      {/* Architecture — From sketch to system */}
      <ArchitectureDiagram />

      {/* Process */}
      <div id="process" className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto scroll-mt-16 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              eyebrow={tProcess("eyebrow")}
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
      </div>

      {/* Why Niway */}
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow={tWhy("eyebrow")}
            title={tWhy("title")}
            subtitle={tWhy("subtitle")}
          />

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

      {/* Lab */}
      <div id="lab" className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto scroll-mt-16 px-4">
          <div className="mx-auto max-w-5xl">
            <SectionHeader
              eyebrow={tLab("eyebrow")}
              title={tLab("title")}
              subtitle={tLab("subtitle")}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LAB_PRODUCTS.map(({ key, href }) => {
                const cardContent = (
                  <Card
                    className={`h-full border-2 ${href ? "transition-shadow group-hover:shadow-lg" : ""}`}
                  >
                    <CardContent className="space-y-2 p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">
                          {tLab(`${key}Name` as "laqiName")}
                        </h3>
                        {href && (
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand-pink" />
                        )}
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {tLab(`${key}Description` as "laqiDescription")}
                      </p>
                      <Badge variant="secondary">{tLab(`${key}Tag` as "laqiTag")}</Badge>
                    </CardContent>
                  </Card>
                );
                return href ? (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div key={key}>{cardContent}</div>
                );
              })}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">{tLab("closingNote")}</p>
          </div>
        </div>
      </div>

      {/* About */}
      <div id="about" className="container mx-auto scroll-mt-16 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            eyebrow={tAbout("eyebrow")}
            title={tAbout("title")}
            subtitle={tAbout("subtitle")}
          />

          <Card className="border-2">
            <CardContent className="space-y-4 p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-2xl font-semibold">{tAbout("founderName")}</h3>
                  <p className="text-sm text-brand-pink">{tAbout("founderRole")}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://cs19.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    {tAbout("founderSiteLink")}
                  </a>
                  <a
                    href="https://github.com/csdev19"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Github className="h-4 w-4" />
                    {tAbout("founderLink")}
                  </a>
                </div>
              </div>
              <p className="leading-relaxed text-muted-foreground">{tAbout("founderBio")}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {FOUNDER_STACK.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 text-center">
            <div className="text-sm font-semibold text-brand-orange">
              {tAbout("specialistsTitle")}
            </div>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              {tAbout("specialistsText")}
            </p>
          </div>
        </div>
      </div>

      {/* Working models */}
      <div className="border-y border-border/60 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <SectionHeader eyebrow={tModes("eyebrow")} title={tModes("title")} />

            <div className="grid gap-6 md:grid-cols-3">
              {WORK_MODES.map(({ key, icon: Icon }) => (
                <Card key={key} className="border-2">
                  <CardContent className="space-y-3 p-6">
                    <Icon className="h-6 w-6 text-brand-pink" />
                    <div>
                      <h3 className="text-xl font-semibold">
                        {tModes(`${key}Title` as "projectTitle")}
                      </h3>
                      <p className="text-sm font-medium text-brand-pink">
                        {tModes(`${key}Hook` as "projectHook")}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tModes(`${key}Description` as "projectDescription")}
                    </p>
                    <p className="text-sm font-medium text-brand-teal">
                      {tModes(`${key}GoodFor` as "projectGoodFor")}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow={tFaq("eyebrow")} title={tFaq("title")} />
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
                <Badge variant="outline" className="text-sm">
                  {tCta("eyebrow")}
                </Badge>
                <h2 className="font-heading text-4xl font-bold md:text-5xl">{tCta("title")}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{tCta("subtitle")}</p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>{tCta("line1")}</li>
                  <li>{tCta("line2")}</li>
                  <li>{tCta("line3")}</li>
                </ul>
                <p className="text-sm text-muted-foreground">{tCta("responseNote")}</p>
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
              </div>
            </div>

            <Card className="border-2 bg-card/90 backdrop-blur">
              <CardContent className="space-y-1 p-6">
                <h3 className="font-heading text-xl font-semibold">{tContactForm("title")}</h3>
                {features.contactForm ? (
                  <>
                    <p className="pb-3 text-sm text-muted-foreground">{tContactForm("subtitle")}</p>
                    <ContactForm />
                  </>
                ) : (
                  <div className="space-y-5 pt-2">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tContactForm("emailFallbackText")}
                    </p>
                    <Button
                      size="lg"
                      className="w-full text-base"
                      render={
                        <a
                          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                            tContactForm("emailFallbackSubject"),
                          )}`}
                        />
                      }
                    >
                      {tContactForm("emailFallbackCta")}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
                  </div>
                )}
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
                <p className="text-sm text-muted-foreground">{tFooter("descriptor")}</p>
                <p className="text-xs text-muted-foreground/70">{tFooter("supportingLine")}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">{tFooter("productHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#services" className="transition-colors hover:text-primary">
                      {tFooter("linkServices")}
                    </a>
                  </li>
                  <li>
                    <a href="#stack" className="transition-colors hover:text-primary">
                      {tFooter("linkStack")}
                    </a>
                  </li>
                  <li>
                    <a href="#process" className="transition-colors hover:text-primary">
                      {tFooter("linkProcess")}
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
                <h4 className="font-semibold">{tFooter("companyHeading")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#about" className="transition-colors hover:text-primary">
                      {tFooter("linkAbout")}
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
              <p className="font-medium text-foreground/80">{tFooter("brandLine")}</p>
              <p className="mt-2">{tFooter("copyright", { year: new Date().getFullYear() })}</p>
              <p className="mt-1 text-xs text-muted-foreground/70">{tFooter("etymology")}</p>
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
