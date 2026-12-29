import { useId } from "react";

/**
 * Niway brand mark: a flame (pink → orange gradient) held by an open teal
 * hand. Referenced by the nav, footer, hero panel, and favicon.
 *
 * Each instance gets its own gradient id via useId() — the mark renders
 * multiple times per page (nav, footer, hero panel, hero badge), and SVG
 * gradient references are resolved by document-wide id, so a shared id
 * would make every instance repaint using whichever one mounted last.
 */
export function NiwayMark({ className }: { className?: string }) {
  const gradientId = useId();
  return (
    <svg
      viewBox="0 0 688 942"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M266.76 73.5167C266.76 47.721 262.406 22.9707 254.412 0C303.6 35.5532 345.31 81.3911 376.617 134.493C394.391 165.52 399.658 198.827 400.069 211.602C400.069 219.936 399.242 228.071 397.668 235.925C380.429 290.508 346.17 337.595 302.172 372.535C235.89 419.954 192.7 497.525 192.7 585.171C192.7 585.741 192.702 586.311 192.705 586.88C193.157 657.401 209.792 686.462 249.209 729.395C253.593 734.171 248.607 741.352 242.753 738.568C117.222 678.857 50.047 579.753 50.047 427C72.3624 452.98 98.0142 463.097 130.192 475.788L131.887 476.457C126.463 455.655 123.577 430.5 123.577 411.332C123.577 360.5 184.614 255 219.423 210.892C249.024 173.382 266.76 125.578 266.76 73.5167Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M508.692 675.173C601.267 580.24 635.208 500.773 606.5 372.535C562.453 500.492 485 520 443 520C575.5 434.5 552.669 305.713 461.5 179C457.432 265.241 425.318 359.164 362.435 410.211C295.15 464.831 247.011 518.316 247.011 601.199C247.011 686.087 254.667 715.25 335.239 749.594C335.855 749.857 336.531 750.001 337.201 749.996C394.306 749.583 470.651 714.183 508.692 675.173Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M0 941.229V792.229H166.5C213.5 773.728 260.5 671.728 300 681.228C337.014 690.13 336 696.228 285.5 811.728C470.5 815.728 513 823.228 629.5 672.229C648 655.727 695.5 658.228 686.5 705.728C649 802.227 552 933.227 405 941.229H0Z"
        fill="#38D6C4"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="353.164"
          y1="838.374"
          x2="353.164"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF0074" />
          <stop offset="1" stopColor="#FF9C00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Single-color version of the mark (fill defaults to currentColor), for
 * contexts that can't render the gradient — print, single-tone UI, the
 * Safari pinned-tab mask icon.
 */
export function NiwayMarkMono({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 688 925"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M264.76 73.5167C264.76 47.721 260.406 22.9707 252.412 0C301.6 35.5532 343.31 81.3911 374.617 134.493C392.391 165.52 397.658 198.827 398.069 211.602C398.069 219.936 397.242 228.071 395.668 235.925C378.429 290.508 344.17 337.595 300.172 372.535C233.89 419.954 190.7 497.525 190.7 585.171C190.7 585.741 190.702 586.311 190.705 586.88C191.157 657.401 207.792 686.462 247.209 729.395C251.593 734.171 246.607 741.352 240.753 738.568C115.222 678.857 48.047 579.753 48.047 427C70.3624 452.98 96.0142 463.097 128.192 475.788L129.887 476.457C124.463 455.655 121.577 430.5 121.577 411.332C121.577 360.5 182.614 255 217.423 210.892C247.024 173.382 264.76 125.578 264.76 73.5167Z" />
      <path d="M506.692 675.173C599.267 580.24 633.208 500.773 604.5 372.535C560.453 500.492 483 520 441 520C573.5 434.5 550.669 305.713 459.5 179C455.432 265.241 423.318 359.164 360.435 410.211C293.15 464.831 245.011 518.316 245.011 601.199C245.011 686.087 252.667 715.25 333.239 749.594C333.855 749.857 334.531 750.001 335.201 749.996C392.306 749.583 468.651 714.183 506.692 675.173Z" />
      <path d="M0 924.229V775.229H166.5C213.5 756.728 260.5 654.728 300 664.228C337.014 673.13 336 679.228 285.5 794.728C470.5 798.728 513 806.228 629.5 655.229C648 638.727 695.5 641.228 686.5 688.728C649 785.227 552 916.227 405 924.229H0Z" />
    </svg>
  );
}

export function NiwayLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-[15px] ${className ?? ""}`}>
      <NiwayMark className="h-[34px] w-auto" />
      <span className="font-sans text-[29px] leading-none font-bold tracking-[-0.06em] text-brand-pink">
        NIWAY
      </span>
    </div>
  );
}
