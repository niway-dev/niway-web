import { useTranslations } from "@niway-web/i18n";

import { NiwayMark } from "./logo";
import {
  NiwayArrow,
  NiwayCode,
  NiwayDiagram,
  NiwayPerson,
  NiwayShip,
  NiwaySketch,
} from "./niway-sketch";
import { TechTile } from "./tech-tile";

/**
 * The hero's primary visual: idea → shape → build → ship, told through the
 * Niway sketch language instead of a fake SaaS dashboard. Two variants ship
 * in the DOM — `HeroProcessFull` (desktop, ≥ lg) and `HeroProcessCompact`
 * (tablet/mobile) — gated by Tailwind breakpoints rather than JS, so there's
 * no client/server layout mismatch.
 *
 * Entrance motion comes entirely from tw-animate-css utilities already in
 * the project (fade-in/slide-in + delay-*), no new animation library. Every
 * animated element also carries `motion-reduce:animate-none` so it renders
 * fully visible, instantly, when the visitor prefers reduced motion.
 */

const ENTER = "animate-in fade-in-0 fill-mode-backwards duration-700 motion-reduce:animate-none";

/** A dashed "Cloudflare" boundary holding a few of the real tech artifacts — the same tiles used in the "From sketch to system" section below. */
function ArchitectureCluster({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-xl border border-dashed border-brand-teal/40 p-2.5 ${compact ? "flex flex-wrap justify-center gap-1.5" : "flex gap-2"}`}
    >
      <TechTile name="oRPC" glyph="contract" tone="execution" className="min-w-0 px-2 py-1.5" />
      <TechTile name="Hono" glyph="contract" tone="execution" className="min-w-0 px-2 py-1.5" />
      <TechTile name="Workers" glyph="cloud" tone="infra" className="min-w-0 px-2 py-1.5" />
    </div>
  );
}

function Annotation({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block -rotate-2 text-xs font-medium tracking-wide text-muted-foreground/80 ${className}`}
    >
      {children}
    </span>
  );
}

export function HeroProcessFull() {
  const t = useTranslations("heroProcess");

  return (
    <div className="hidden lg:block lg:pl-6 xl:pl-10">
      <div className="flex flex-col items-start gap-3">
        {/* IDEA */}
        <div className={`flex items-center gap-4 ${ENTER} slide-in-from-bottom-3 delay-0`}>
          <NiwaySketch className="h-12 w-12 text-foreground/70" />
          <NiwayPerson className="h-8 w-6 text-foreground/40" />
          <Annotation>{t("ideaLabel")}</Annotation>
        </div>

        <NiwayArrow className={`h-8 w-4 text-foreground/25 ${ENTER} delay-150`} />

        {/* SHAPE */}
        <div className={`flex items-center gap-5 ${ENTER} slide-in-from-bottom-3 delay-200`}>
          <NiwayDiagram
            className="h-28 w-24 text-foreground/70"
            labels={[t("diagramUser"), t("diagramApp"), t("diagramApi"), t("diagramDatabase")]}
          />
          <Annotation>{t("shapeLabel")}</Annotation>
        </div>

        <NiwayArrow className={`h-8 w-4 text-foreground/25 ${ENTER} delay-300`} />

        {/* ARCHITECTURE — real artifacts, same tiles as the section below */}
        <div className={`flex items-center gap-5 ${ENTER} slide-in-from-bottom-3 delay-300`}>
          <ArchitectureCluster />
          <Annotation>{t("architectureLabel")}</Annotation>
        </div>

        <NiwayArrow className={`h-8 w-4 text-foreground/25 ${ENTER} delay-500`} />

        {/* BUILD */}
        <div className={`flex items-center gap-5 ${ENTER} slide-in-from-bottom-3 delay-500`}>
          <NiwayCode className="h-16 w-32 text-foreground/70" />
          <NiwayPerson className="h-9 w-7 text-foreground/40" />
          <Annotation>{t("buildLabel")}</Annotation>
        </div>

        <NiwayArrow className={`h-8 w-4 text-foreground/25 ${ENTER} delay-700`} />

        {/* SHIP */}
        <div className={`flex items-center gap-4 ${ENTER} slide-in-from-bottom-3 delay-700`}>
          <NiwayMark className={`h-9 w-9 ${ENTER} slide-in-from-top-8 duration-1000 delay-700`} />
          <NiwayShip className="h-11 w-36 text-foreground" label={t("shippedBadge")} />
          <Annotation>{t("shipLabel")}</Annotation>
        </div>
      </div>
    </div>
  );
}

export function HeroProcessCompact() {
  const t = useTranslations("heroProcess");

  const steps = [
    { label: t("sketchStep"), icon: <NiwaySketch className="h-9 w-9 text-foreground/70" /> },
    {
      label: t("shapeStep"),
      icon: (
        <NiwayDiagram
          className="h-20 w-[70px] text-foreground/70"
          labels={[t("diagramUser"), t("diagramApp"), t("diagramApi"), t("diagramDatabase")]}
        />
      ),
    },
    { label: t("architectureStep"), icon: <ArchitectureCluster compact /> },
    { label: t("buildStep"), icon: <NiwayCode className="h-10 w-20 text-foreground/70" /> },
    {
      label: t("shipStep"),
      icon: (
        <div className="flex items-center gap-2">
          <NiwayMark className="h-6 w-6" />
          <NiwayShip className="h-9 w-28 text-foreground" label={t("shippedBadge")} />
        </div>
      ),
    },
  ] as const;

  // Tailwind needs literal class names to scan — not computed template
  // strings — so the per-step stagger is a lookup, not `delay-${i * 150}`.
  const STEP_DELAYS = ["delay-0", "delay-150", "delay-300", "delay-500", "delay-700"] as const;

  return (
    <div className="mt-10 flex flex-col items-center gap-2 lg:hidden">
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-col items-center gap-2">
          <div
            className={`flex flex-col items-center gap-1.5 ${ENTER} slide-in-from-bottom-3 ${STEP_DELAYS[i]}`}
          >
            {step.icon}
            <span className="text-[11px] font-semibold tracking-widest text-muted-foreground/70">
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && <NiwayArrow className="h-5 w-3 text-foreground/25" />}
        </div>
      ))}
    </div>
  );
}
