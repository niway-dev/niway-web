/**
 * Niway brand mark: a flame (pink → orange gradient) resting on a teal
 * chevron — the "hearth". Referenced by the nav, footer, and favicon.
 */
export function NiwayMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="niway-flame"
          x1="16"
          y1="0"
          x2="16"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF0074" />
          <stop offset="1" stopColor="#FF9C00" />
        </linearGradient>
      </defs>
      <path
        d="M15.6 0.5c.6 3.1-1 4.6-2.6 6.2-1.9 1.9-3.9 3.9-3.9 7.7 0 1 .2 1.9.5 2.7-1.1-.9-1.8-2.3-1.9-3.8-2 2-3.1 4.6-3.1 7.4 0 5.6 4.9 10.1 11 10.1s11-4.5 11-10.1c0-4.6-2.3-7.6-4.3-10.3-1.7-2.3-3.2-4.2-2.9-6.7-1.5.6-2.6 1.9-3 3.5-.5-2.4-.4-4.7.2-6.7Z"
        fill="url(#niway-flame)"
      />
      <path
        d="M3 25.5 16 35l13-9.5"
        stroke="#02DFCE"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NiwayLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <NiwayMark className="h-7 w-7" />
      <span className="font-heading text-2xl font-bold tracking-tight text-brand-pink">NIWAY</span>
    </div>
  );
}
