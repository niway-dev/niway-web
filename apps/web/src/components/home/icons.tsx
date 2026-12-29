export function ArrowDownIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`ml-[0.15em] inline h-[0.8em] w-[0.8em] align-[-0.06em] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      <path d="M10 3 V17 M4.5 11.5 L10 17 L15.5 11.5" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`ml-[0.15em] inline h-[0.8em] w-[0.8em] align-[-0.06em] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      <path d="M10 17 V3 M4.5 8.5 L10 3 L15.5 8.5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`ml-[0.15em] inline h-[0.8em] w-[0.8em] align-[-0.06em] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      <path d="M5 15 L15 5 M7 5 H15 V13" />
    </svg>
  );
}
