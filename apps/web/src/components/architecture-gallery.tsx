import { useCallback, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Minimize2, Minus, Move, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "@niway-web/i18n";

type Architecture = {
  name: string;
  kind: string;
  src: string;
};

// These are actual diagrams made with the team's diagram tool, rather than a
// decorative approximation of an architecture. Keeping the assets in public
// also means they remain easy to replace as new projects are documented.
const ARCHITECTURES: Architecture[] = [
  {
    name: "Kaipu · layers",
    kind: "Web · Desktop · API · Data",
    src: "/assets/architecture/kaipu-layers.png",
  },
  {
    name: "Trip Planner · layers",
    kind: "Web · Mobile · Backend",
    src: "/assets/architecture/trip-planner-layers.png",
  },
  {
    name: "Runtime flow",
    kind: "TanStack Start · Cloudflare",
    src: "/assets/architecture/runtime-flow.png",
  },
  {
    name: "Fullstack flow",
    kind: "Web · Workers · Tooling",
    src: "/assets/architecture/fullstack-flow.png",
  },
];

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.25;

export function ArchitectureGallery({
  expanded,
  onExpandedChange,
}: {
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}) {
  const t = useTranslations("architectureGallery");
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragOrigin = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const active = ARCHITECTURES[selected];

  const constrainPan = useCallback((next: { x: number; y: number }, scale: number) => {
    const viewport = viewportRef.current;
    if (!viewport || scale <= 1) return { x: 0, y: 0 };

    const maxX = (viewport.clientWidth * (scale - 1)) / 2;
    const maxY = (viewport.clientHeight * (scale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, next.x)),
      y: Math.max(-maxY, Math.min(maxY, next.y)),
    };
  }, []);

  const updateZoom = useCallback(
    (nextZoom: number) => {
      const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
      setZoom(clampedZoom);
      setPan((current) => constrainPan(current, clampedZoom));
    },
    [constrainPan],
  );

  function resetView() {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  }

  function selectArchitecture(index: number) {
    setSelected(index);
    resetView();
  }

  return (
    <section
      aria-label={t("label")}
      className={`mx-auto w-full lg:ml-auto ${expanded ? "max-w-none animate-in fade-in-0 zoom-in-95 duration-500 motion-reduce:animate-none" : "max-w-[38rem]"}`}
    >
      <div className="relative rounded-[1.75rem] border border-foreground/10 bg-card p-3 shadow-[0_24px_60px_-26px_rgba(15,17,21,.28)] sm:p-4 dark:bg-[#0c1020] dark:shadow-2xl dark:shadow-brand-pink/10">
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-[radial-gradient(circle_at_85%_10%,rgba(255,0,112,.12),transparent_32%),radial-gradient(circle_at_12%_92%,rgba(2,223,206,.12),transparent_30%)] dark:bg-[radial-gradient(circle_at_85%_10%,rgba(255,0,112,.22),transparent_32%),radial-gradient(circle_at_12%_92%,rgba(0,211,197,.16),transparent_30%)]" />

        <div className="relative overflow-hidden rounded-[1.15rem] border border-slate-200 bg-[#f3f6fb] dark:border-white/10 dark:bg-[#05070d]">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-transparent">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-brand-pink" />
              <span className="h-2 w-2 rounded-full bg-brand-orange" />
              <span className="h-2 w-2 rounded-full bg-brand-teal" />
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:inline dark:text-white/50">
                {t("windowLabel")}
              </span>
              <button
                type="button"
                onClick={() => onExpandedChange(!expanded)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600 transition-all hover:border-brand-pink/50 hover:text-brand-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink dark:border-white/15 dark:bg-white/5 dark:text-white/70 dark:hover:border-brand-pink/70 dark:hover:text-white"
              >
                {expanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
                {expanded ? t("minimize") : t("expand")}
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            className={`group/viewport relative flex touch-none items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.9),transparent_68%)] p-3 dark:bg-none sm:p-5 ${expanded ? "aspect-[2.15/1]" : "aspect-[1.3/1]"} ${isDragging ? "cursor-grabbing" : zoom > 1 ? "cursor-grab" : "cursor-zoom-in"}`}
            onWheel={(event) => {
              event.preventDefault();
              updateZoom(zoom + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
            }}
            onPointerDown={(event) => {
              if (zoom === MIN_ZOOM) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              dragOrigin.current = {
                x: event.clientX,
                y: event.clientY,
                panX: pan.x,
                panY: pan.y,
              };
              setIsDragging(true);
            }}
            onPointerMove={(event) => {
              if (!dragOrigin.current) return;
              setPan(
                constrainPan(
                  {
                    x: dragOrigin.current.panX + event.clientX - dragOrigin.current.x,
                    y: dragOrigin.current.panY + event.clientY - dragOrigin.current.y,
                  },
                  zoom,
                ),
              );
            }}
            onPointerUp={() => {
              dragOrigin.current = null;
              setIsDragging(false);
            }}
            onPointerCancel={() => {
              dragOrigin.current = null;
              setIsDragging(false);
            }}
          >
            <img
              key={active.src}
              src={active.src}
              alt={`${active.name} architecture diagram`}
              draggable={false}
              className="pointer-events-none max-h-full max-w-full animate-in fade-in-0 zoom-in-95 select-none object-contain duration-500 motion-reduce:animate-none"
              style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
            />
            <div
              className="absolute bottom-3 left-3 z-10 flex items-center gap-1 rounded-lg border border-slate-200 bg-white/90 p-1 shadow-sm backdrop-blur dark:border-white/15 dark:bg-[#111521]/90"
              onPointerDown={(event) => event.stopPropagation()}
              onWheel={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => updateZoom(zoom - ZOOM_STEP)}
                disabled={zoom <= MIN_ZOOM}
                aria-label={t("zoomOut")}
                className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:text-white/70 dark:hover:bg-white/10"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-9 text-center font-mono text-[10px] font-semibold tabular-nums text-slate-500 dark:text-white/60">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => updateZoom(zoom + ZOOM_STEP)}
                disabled={zoom >= MAX_ZOOM}
                aria-label={t("zoomIn")}
                className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:text-white/70 dark:hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <span className="mx-0.5 h-4 w-px bg-slate-200 dark:bg-white/15" />
              <button
                type="button"
                onClick={resetView}
                disabled={zoom === MIN_ZOOM && pan.x === 0 && pan.y === 0}
                aria-label={t("resetView")}
                className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:text-white/70 dark:hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 rounded-md bg-white/75 px-2 py-1 font-mono text-[10px] font-medium text-slate-500 opacity-0 transition-opacity group-hover/viewport:opacity-100 dark:bg-black/35 dark:text-white/55 sm:flex">
              <Move className="h-3 w-3" /> {t("interactionHint")}
            </div>
          </div>
        </div>

        <div className="relative mt-3 grid grid-cols-2 gap-2">
          {ARCHITECTURES.map((architecture, index) => {
            const isSelected = index === selected;
            return (
              <button
                key={architecture.name}
                type="button"
                onClick={() => selectArchitecture(index)}
                aria-pressed={isSelected}
                className={`group flex min-w-0 items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink ${
                  isSelected
                    ? "border-brand-pink/60 bg-brand-pink/5 text-foreground dark:bg-white/10 dark:text-white"
                    : "border-border bg-background/70 text-muted-foreground hover:border-foreground/30 hover:bg-muted hover:text-foreground dark:border-white/10 dark:bg-black/10 dark:text-white/55 dark:hover:border-white/30 dark:hover:bg-white/5 dark:hover:text-white/85"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold">{architecture.name}</span>
                  <span className="mt-0.5 block truncate text-[10px] text-current opacity-60">
                    {architecture.kind}
                  </span>
                </span>
                <ArrowUpRight
                  className={`ml-2 h-3.5 w-3.5 shrink-0 transition-transform ${isSelected ? "text-brand-pink" : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-medium tracking-wide text-muted-foreground">
        {t("caption")}
      </p>
    </section>
  );
}
