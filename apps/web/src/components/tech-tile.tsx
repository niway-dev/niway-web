/**
 * Small "artifact" tiles that stand in for a piece of technology without
 * turning the page into a logo wall. Each tile pairs a short, abstract,
 * category-shaped glyph (a window for a frontend, a table for a database,
 * a session card for auth…) with the tool's real name — the name does the
 * identifying, the glyph does the categorizing.
 *
 * Color is semantic, per the Niway system:
 *   product   → brand-pink   (experience / what people touch)
 *   execution → brand-orange (data, build, runtime)
 *   infra     → brand-teal   (path, infrastructure, edge)
 */

export type TileTone = "product" | "execution" | "infra";
export type TileGlyph = "window" | "contract" | "table" | "session" | "cloud" | "package";

const TONE_CLASSES: Record<TileTone, { border: string; bg: string; icon: string }> = {
  product: { border: "border-brand-pink/25", bg: "bg-brand-pink/5", icon: "text-brand-pink" },
  execution: {
    border: "border-brand-orange/25",
    bg: "bg-brand-orange/5",
    icon: "text-brand-orange",
  },
  infra: { border: "border-brand-teal/25", bg: "bg-brand-teal/5", icon: "text-brand-teal" },
};

function TileGlyphIcon({ kind, className }: { kind: TileGlyph; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none" as const,
    xmlns: "http://www.w3.org/2000/svg",
    className,
    "aria-hidden": true as const,
  };
  switch (kind) {
    case "window":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 14H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "contract":
      return (
        <svg {...common}>
          <path
            d="M9 6L4 12L9 18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 6L20 12L15 18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "table":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 10H21M3 16H21M12 4V20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "session":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 9.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M7 14L9 16L14 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path
            d="M6.5 17a4 4 0 010-8 5.2 5.2 0 019.9-1.6A3.6 3.6 0 0117.5 17h-11Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "package":
      return (
        <svg {...common}>
          <path
            d="M4 8L12 4L20 8V17L12 21L4 17V8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M4 8L12 12M12 12L20 8M12 12V21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function TechTile({
  name,
  sublabel,
  glyph,
  tone,
  className = "",
}: {
  name: string;
  sublabel?: string;
  glyph: TileGlyph;
  tone: TileTone;
  className?: string;
}) {
  const c = TONE_CLASSES[tone];
  return (
    <div
      className={`flex min-w-[92px] flex-col items-center gap-1.5 rounded-xl border ${c.border} ${c.bg} px-3 py-2.5 text-center ${className}`}
    >
      <TileGlyphIcon kind={glyph} className={`h-5 w-5 shrink-0 ${c.icon}`} />
      <div>
        <div className="text-xs leading-tight font-semibold whitespace-nowrap">{name}</div>
        {sublabel && (
          <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{sublabel}</div>
        )}
      </div>
    </div>
  );
}
