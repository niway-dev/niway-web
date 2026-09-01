/**
 * Niway sketch language — a small set of hand-drawn-feeling, stroke-based
 * primitives used to render the "idea → shape → build → ship" process
 * visual in the hero. Thin strokes, controlled (not random) imperfection,
 * no faces, no mascots. Reusable later in Process, Services, and Lab.
 *
 * Everything uses `currentColor` for its stroke unless a brand accent is
 * called for, so callers control tone via a text-color className.
 */

type SketchProps = { className?: string };

/** A diagrammatic person: circle head, no face, simple limbs. */
export function NiwayPerson({ className }: SketchProps) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="5.5" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 9.5V20M12 10L5 16.5M12 10L19 16.5M12 20L6.2 29M12 20L17.8 29"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A short connector between stages: a slightly imperfect line + arrowhead. */
export function NiwayArrow({
  className,
  orientation = "down",
}: SketchProps & { orientation?: "down" | "right" }) {
  if (orientation === "right") {
    return (
      <svg
        viewBox="0 0 48 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M2 9C14 7 30 12 42 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M35 4.5L42.5 10L34.5 14.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 2C7 14 12 30 10 42"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M4.5 35L10 42.5L14.5 34.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A loose, hand-drawn scribble/loop — the visual shorthand for "an idea". */
export function NiwaySketch({ className }: SketchProps) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15 31C12 20 20 9 33 10C46 11 49 23 41 34C34 43 21 42 16 34C13 29 14 26 17 25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M17 25L10 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** A tiny architecture diagram: four stacked, connected boxes. */
export function NiwayDiagram({
  className,
  labels,
}: SketchProps & { labels: [string, string, string, string] }) {
  const boxY = [4, 42, 80, 118];
  return (
    <svg
      viewBox="0 0 132 152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {boxY.map((y, i) => (
        <g key={labels[i]}>
          <rect
            x="2"
            y={y}
            width="128"
            height="26"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <text
            x="66"
            y={y + 17}
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-sans, sans-serif)"
            fontWeight="600"
            letterSpacing="0.5"
            fill="currentColor"
          >
            {labels[i]}
          </text>
          {i < boxY.length - 1 && (
            <>
              {/* connector, arrowhead inlined (SVG <marker>+currentColor is unreliable cross-browser) */}
              <path
                d={`M66 ${y + 26}L66 ${boxY[i + 1] - 5}`}
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d={`M63 ${boxY[i + 1] - 7.5}L66 ${boxY[i + 1] - 3}L69 ${boxY[i + 1] - 7.5}`}
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

/** A minimal code-fragment mock — a small labeled frame, not a fake IDE. */
export function NiwayCode({ className }: SketchProps) {
  return (
    <svg
      viewBox="0 0 176 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="174" height="94" rx="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1 22H175" stroke="currentColor" strokeWidth="1.4" />
      <text
        x="14"
        y="15"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.5"
        fill="currentColor"
        opacity="0.6"
      >
        product.tsx
      </text>
      <text x="14" y="46" fontSize="12" fontFamily="ui-monospace, monospace">
        <tspan fill="var(--brand-teal, #02DFCE)">{"<"}</tspan>
        <tspan fill="currentColor">Product</tspan>
        <tspan fill="var(--brand-teal, #02DFCE)">{" />"}</tspan>
      </text>
      <text x="14" y="68" fontSize="12" fontFamily="ui-monospace, monospace">
        <tspan fill="var(--brand-teal, #02DFCE)">{"<"}</tspan>
        <tspan fill="currentColor">Dashboard</tspan>
        <tspan fill="var(--brand-teal, #02DFCE)">{" />"}</tspan>
      </text>
      <path d="M14 82H90" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
    </svg>
  );
}

/** The resolved final state: a pill badge with a checkmark. */
export function NiwayShip({ className, label }: SketchProps & { label: string }) {
  return (
    <svg
      viewBox="0 0 140 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="138"
        height="42"
        rx="21"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
      />
      <path
        d="M14 22.5L19.5 28L28 15.5"
        stroke="var(--brand-teal, #02DFCE)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="80"
        y="27"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        letterSpacing="1.5"
        fill="currentColor"
      >
        {label}
      </text>
    </svg>
  );
}

/**
 * A tree-fork connector: one line down from a parent, splitting evenly into
 * 2 or 3 lines down to its children. Stretches to fill the row width via
 * `preserveAspectRatio="none"`; `vectorEffect="non-scaling-stroke"` keeps
 * the stroke from distorting under that non-uniform scale.
 */
export function NiwayFork({ branches, className }: SketchProps & { branches: 2 | 3 }) {
  const xs = branches === 2 ? [25, 75] : [50 / 3, 50, 250 / 3];
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M50 0V10"
        stroke="currentColor"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={`M${xs[0]} 10H${xs[xs.length - 1]}`}
        stroke="currentColor"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      {xs.map((x) => (
        <path
          key={x}
          d={`M${x} 10V28`}
          stroke="currentColor"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
