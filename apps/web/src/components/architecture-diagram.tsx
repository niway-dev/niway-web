import { useState } from "react";
import { useTranslations } from "@niway-web/i18n";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@niway-web/web-ui";
import { ChevronDown } from "lucide-react";

import { NiwayFork } from "./niway-sketch";
import { TechTile, type TileGlyph, type TileTone } from "./tech-tile";

type ContainerId = "web" | "mobile" | "desktop" | "api" | "data" | "auth";

type SubKey =
  | "subReact"
  | "subTanstack"
  | "subReactNative"
  | "subKmp"
  | "subElectron"
  | "subOrpc"
  | "subHono"
  | "subWorkers"
  | "subDrizzle"
  | "subPostgres"
  | "subBetterAuth";

type TechEntry = { name: string; subKey: SubKey; glyph: TileGlyph; tone: TileTone };

type Container = {
  id: ContainerId;
  labelKey: "webLabel" | "mobileLabel" | "desktopLabel" | "apiLabel" | "dataLabel" | "authLabel";
  tech: TechEntry[];
};

type Branch = {
  id: "experience" | "system";
  labelKey: "experienceLabel" | "systemLabel";
  tone: TileTone;
  containers: Container[];
};

const BRANCHES: Branch[] = [
  {
    id: "experience",
    labelKey: "experienceLabel",
    tone: "product",
    containers: [
      {
        id: "web",
        labelKey: "webLabel",
        tech: [
          { name: "React", subKey: "subReact", glyph: "window", tone: "product" },
          { name: "TanStack Start", subKey: "subTanstack", glyph: "window", tone: "product" },
        ],
      },
      {
        id: "mobile",
        labelKey: "mobileLabel",
        tech: [
          { name: "React Native", subKey: "subReactNative", glyph: "window", tone: "product" },
          { name: "Kotlin Multiplatform", subKey: "subKmp", glyph: "window", tone: "product" },
        ],
      },
      {
        id: "desktop",
        labelKey: "desktopLabel",
        tech: [{ name: "Electron", subKey: "subElectron", glyph: "window", tone: "product" }],
      },
    ],
  },
  {
    id: "system",
    labelKey: "systemLabel",
    tone: "infra",
    containers: [
      {
        id: "api",
        labelKey: "apiLabel",
        // oRPC/Hono are the execution layer (orange); Workers is the actual
        // infrastructure it runs on (teal) — colored per-tile, not per-branch.
        tech: [
          { name: "oRPC", subKey: "subOrpc", glyph: "contract", tone: "execution" },
          { name: "Hono", subKey: "subHono", glyph: "contract", tone: "execution" },
          { name: "Cloudflare Workers", subKey: "subWorkers", glyph: "cloud", tone: "infra" },
        ],
      },
      {
        id: "data",
        labelKey: "dataLabel",
        tech: [
          { name: "Drizzle", subKey: "subDrizzle", glyph: "table", tone: "execution" },
          { name: "PostgreSQL", subKey: "subPostgres", glyph: "table", tone: "execution" },
        ],
      },
      {
        id: "auth",
        labelKey: "authLabel",
        // Auth is the gate on the path into the system — infra tone.
        tech: [{ name: "Better Auth", subKey: "subBetterAuth", glyph: "session", tone: "infra" }],
      },
    ],
  },
];

const REVEAL =
  "animate-in fade-in-0 slide-in-from-top-2 fill-mode-backwards duration-500 motion-reduce:animate-none";

function ContainerNode({
  container,
  tone,
  expanded,
  onToggle,
}: {
  container: Container;
  tone: TileTone;
  expanded: boolean;
  onToggle: () => void;
}) {
  const tArch = useTranslations("architecture");
  const toneRing =
    tone === "product" ? "focus-visible:ring-brand-pink" : "focus-visible:ring-brand-teal";
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        title={tArch("expandHint")}
        className={`flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold tracking-wide transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 ${toneRing}`}
      >
        {tArch(container.labelKey)}
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {expanded && (
        <div className={`mt-3 flex flex-wrap justify-center gap-2 ${REVEAL}`}>
          {container.tech.map((entry) => (
            <TechTile
              key={entry.name}
              name={entry.name}
              sublabel={tArch(entry.subKey)}
              glyph={entry.glyph}
              tone={entry.tone}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ArchitectureDiagram() {
  const tArch = useTranslations("architecture");
  const [expanded, setExpanded] = useState<Set<ContainerId>>(new Set());

  function toggle(id: ContainerId) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div id="architecture" className="container mx-auto scroll-mt-16 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl space-y-4 text-center">
          <span className="inline-block rounded-full border border-border px-4 py-1 text-sm text-muted-foreground">
            {tArch("eyebrow")}
          </span>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">{tArch("title")}</h2>
          <p className="text-xl text-muted-foreground">{tArch("subtitle")}</p>
        </div>

        {/* Desktop / tablet: an actual C4-style tree, click a container to reveal its stack */}
        <div className="mx-auto hidden max-w-4xl md:block">
          <div className="flex flex-col items-center">
            <div className="rounded-lg border border-foreground/20 bg-background px-5 py-2 font-heading text-sm font-bold tracking-wide">
              {tArch("root")}
            </div>
            <NiwayFork branches={2} className="h-7 w-64 text-border" />

            <div className="grid w-full grid-cols-2 gap-8">
              {BRANCHES.map((branch) => (
                <div key={branch.id} className="flex flex-col items-center">
                  <span
                    className={`text-xs font-semibold tracking-widest ${branch.tone === "product" ? "text-brand-pink" : "text-brand-teal"}`}
                  >
                    {tArch(branch.labelKey)}
                  </span>
                  <NiwayFork branches={3} className="h-6 w-full text-border" />
                  <div className="grid w-full grid-cols-3 gap-3">
                    {branch.containers.map((container) => (
                      <ContainerNode
                        key={container.id}
                        container={container}
                        tone={branch.tone}
                        expanded={expanded.has(container.id)}
                        onToggle={() => toggle(container.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: the same content as a plain expandable list — reuses the FAQ accordion */}
        <div className="mx-auto max-w-md md:hidden">
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="mb-6 last:mb-0">
              <span
                className={`text-xs font-semibold tracking-widest ${branch.tone === "product" ? "text-brand-pink" : "text-brand-teal"}`}
              >
                {tArch(branch.labelKey)}
              </span>
              <Accordion multiple className="mt-2">
                {branch.containers.map((container) => (
                  <AccordionItem key={container.id} value={container.id}>
                    <AccordionTrigger className="text-sm font-semibold">
                      {tArch(container.labelKey)}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {container.tech.map((entry) => (
                          <TechTile
                            key={entry.name}
                            name={entry.name}
                            sublabel={tArch(entry.subKey)}
                            glyph={entry.glyph}
                            tone={entry.tone}
                          />
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">{tArch("closingNote")}</p>
      </div>
    </div>
  );
}
