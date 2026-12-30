import { useState, type ReactNode } from "react";
import { useTranslations } from "@niway-web/i18n";

import { ArrowDownIcon } from "./icons";

type LayerKey = "web" | "mobile" | "desktop" | "backend" | "infra";

const SVG_STYLE = (stroke: string) => ({
  fill: "none",
  stroke,
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const SLABS: Record<
  LayerKey,
  { top: string; background: string; boxShadow: string; svg: ReactNode }
> = {
  infra: {
    top: "75%",
    background: "linear-gradient(135deg, #48484C, #232326 55%, #161618)",
    boxShadow:
      "inset 1px 1px 0 rgba(255,255,255,.4), 1px 1px 0 #0E0E10, 2px 2px 0 #0A0A0B, 3px 3px 0 #0E0E10, 4px 4px 0 #0A0A0B, 5px 5px 0 #0E0E10, 6px 6px 0 #0A0A0B, 7px 7px 0 #0E0E10, 8px 8px 0 #0A0A0B, 9px 9px 0 #0E0E10, 10px 10px 0 #0A0A0B, 11px 11px 0 #0E0E10, 12px 12px 0 #0A0A0B, 13px 13px 0 #0E0E10, 14px 14px 0 #0A0A0B, 46px 46px 44px -6px rgba(0,0,0,.34)",
    svg: (
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        style={SVG_STYLE("#8C8C92")}
      >
        <path
          d="M60 90 H240 M60 150 H240 M60 210 H240 M90 60 V240 M150 60 V240 M210 60 V240"
          strokeWidth={2}
          opacity={0.5}
        />
        <rect x="72" y="72" width="36" height="36" rx="5" fill="#1B1B1D" />
        <rect x="192" y="72" width="36" height="36" rx="5" fill="#1B1B1D" />
        <rect x="132" y="132" width="36" height="36" rx="5" fill="#FF791F" stroke="#FF791F" />
        <rect x="72" y="192" width="36" height="36" rx="5" fill="#1B1B1D" />
        <rect x="192" y="192" width="36" height="36" rx="5" fill="#1B1B1D" />
      </svg>
    ),
  },
  backend: {
    top: "56.25%",
    background: "linear-gradient(135deg, #5FEBDF, #1FD3C5 50%, #0DBBAE)",
    boxShadow:
      "inset 1px 1px 0 rgba(255,255,255,.85), 1px 1px 0 #07877D, 2px 2px 0 #067268, 3px 3px 0 #07877D, 4px 4px 0 #067268, 5px 5px 0 #07877D, 6px 6px 0 #067268, 7px 7px 0 #07877D, 8px 8px 0 #067268, 9px 9px 0 #07877D, 10px 10px 0 #067268, 11px 11px 0 #07877D, 12px 12px 0 #067268, 46px 46px 44px -6px rgba(0,0,0,.34)",
    svg: (
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        style={SVG_STYLE("#05574F")}
      >
        <rect x="52" y="60" width="196" height="180" rx="8" />
        <path d="M52 104 H248 M52 150 H248 M52 196 H248 M118 60 V240" />
      </svg>
    ),
  },
  desktop: {
    top: "37.5%",
    background: "linear-gradient(135deg, #F7F7F8, #D8D8DB 60%, #C6C6CA)",
    boxShadow:
      "inset 1px 1px 0 #fff, 1px 1px 0 #9C9CA1, 2px 2px 0 #8B8B90, 3px 3px 0 #9C9CA1, 4px 4px 0 #8B8B90, 5px 5px 0 #9C9CA1, 6px 6px 0 #8B8B90, 7px 7px 0 #9C9CA1, 8px 8px 0 #8B8B90, 9px 9px 0 #9C9CA1, 10px 10px 0 #8B8B90, 46px 46px 44px -6px rgba(0,0,0,.34)",
    svg: (
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        style={SVG_STYLE("#55555A")}
      >
        <rect x="44" y="64" width="212" height="172" rx="10" />
        <path d="M44 98 H256 M112 98 V236" />
        <circle cx="64" cy="81" r="4" />
        <circle cx="80" cy="81" r="4" />
        <circle cx="96" cy="81" r="4" />
      </svg>
    ),
  },
  mobile: {
    top: "18.75%",
    background: "linear-gradient(135deg, #FF5A78, #FF4143 40%, #FF791F)",
    boxShadow:
      "inset 1px 1px 0 rgba(255,255,255,.7), 1px 1px 0 #B8361A, 2px 2px 0 #A02B12, 3px 3px 0 #B8361A, 4px 4px 0 #A02B12, 5px 5px 0 #B8361A, 6px 6px 0 #A02B12, 7px 7px 0 #B8361A, 8px 8px 0 #A02B12, 9px 9px 0 #B8361A, 10px 10px 0 #A02B12, 46px 46px 44px -6px rgba(0,0,0,.34)",
    svg: (
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        style={SVG_STYLE("#4A0C08")}
      >
        <rect x="96" y="44" width="108" height="212" rx="18" />
        <path d="M136 62 H164 M116 92 H184 M116 122 H184 M116 152 H160" />
        <rect x="116" y="204" width="68" height="30" rx="8" />
      </svg>
    ),
  },
  web: {
    top: "0%",
    background:
      "#fff radial-gradient(circle at 10px 10px, #5E9CA3 1.1px, transparent 1.5px) 0 0 / 20px 20px",
    boxShadow:
      "inset 1px 1px 0 #fff, 1px 1px 0 #D9D9D9, 2px 2px 0 #C4C4C4, 3px 3px 0 #D9D9D9, 4px 4px 0 #C4C4C4, 5px 5px 0 #D9D9D9, 46px 46px 44px -6px rgba(0,0,0,.34)",
    svg: (
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        style={SVG_STYLE("#1E1E1E")}
      >
        <rect x="40" y="60" width="220" height="180" rx="6" fill="#fff" />
        <path d="M40 92 H260 M60 124 H150 M60 144 H132" />
        <rect x="60" y="172" width="64" height="26" rx="5" />
        <rect x="172" y="116" width="68" height="100" rx="4" />
      </svg>
    ),
  },
};

const SLAB_ORDER: LayerKey[] = ["infra", "backend", "desktop", "mobile", "web"];

const ROWS = [
  { key: "web", label: "webLabel", description: "webDescription", tech: "webTech" },
  { key: "mobile", label: "mobileLabel", description: "mobileDescription", tech: "mobileTech" },
  {
    key: "desktop",
    label: "desktopLabel",
    description: "desktopDescription",
    tech: "desktopTech",
  },
  { key: "backend", label: "backendLabel", description: "backendDescription", tech: "backendTech" },
  { key: "infra", label: "infraLabel", description: "infraDescription", tech: "infraTech" },
] as const;

export function LayersSection() {
  const t = useTranslations("layers");
  const [active, setActive] = useState<LayerKey | null>(null);

  return (
    <section
      id="capas"
      className="mx-auto box-border max-w-[1304px] scroll-mt-[76px] px-8 pt-[clamp(88px,10vw,150px)] pb-[clamp(64px,7vw,104px)] [@media(max-width:820px)]:scroll-mt-[136px]"
    >
      <div className="flex flex-wrap items-center gap-x-[72px] gap-y-12">
        <div
          aria-hidden="true"
          className="flex min-w-[min(300px,100%)] flex-[1_1_460px] justify-center"
        >
          <div className="relative aspect-[480/640] w-[min(480px,100%)] [container-type:inline-size]">
            {SLAB_ORDER.map((key) => {
              const slab = SLABS[key];
              return (
                <div
                  key={key}
                  className="layer-slab absolute inset-x-0 h-0"
                  style={{
                    top: slab.top,
                    translate: active === key ? "-7cqw -5cqw" : "0 0",
                  }}
                >
                  <div
                    className="absolute top-0 left-1/2 mt-[-14cqw] ml-[-31cqw] h-[62cqw] w-[62cqw] rounded-[22px] [transform:rotateX(56deg)_rotateZ(45deg)]"
                    style={{ background: slab.background, boxShadow: slab.boxShadow }}
                  >
                    {slab.svg}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="min-w-[min(300px,100%)] flex-[1_1_480px]">
          <h2 className="text-[clamp(38px,4.6vw,62px)] leading-[1.1] tracking-[-0.01em]">
            {t("title")}
          </h2>
          <p className="mt-[22px] max-w-[620px] text-lg leading-[1.6] text-[#3A3A3C] text-pretty">
            {t("lead")}
          </p>
          <div className="mt-[34px] flex flex-col">
            <ul
              className="m-0 flex list-none flex-col p-0"
              onBlur={(event) => {
                const next = event.relatedTarget instanceof Node ? event.relatedTarget : null;
                if (!event.currentTarget.contains(next)) setActive(null);
              }}
            >
              {ROWS.map(({ key, label, description, tech }) => (
                <li
                  key={key}
                  tabIndex={0}
                  className="layer-row flex w-full cursor-pointer flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-[#C6C6C6] px-3.5 py-[18px] text-left text-foreground shadow-[inset_0_1px_0_#FFFFFF]"
                  style={{ background: active === key ? "rgba(255,255,255,.55)" : "transparent" }}
                  onClick={() => setActive(key)}
                  onFocus={() => setActive(key)}
                  onPointerEnter={() => setActive(key)}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setActive(null);
                  }}
                >
                  <span className="flex-[0_0_190px] font-heading text-[25px] leading-[1.3]">
                    {t(label)}
                  </span>
                  <span className="block flex-[1_1_250px]">
                    <span className="block text-base leading-normal text-[#3A3A3C]">
                      {t(description)}
                    </span>
                    <span className="mt-1 block font-mono text-[13px] leading-normal text-[#5F5F64]">
                      {t(tech)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#C6C6C6] px-3.5 pt-[18px] shadow-[inset_0_1px_0_#FFFFFF]">
              <p className="font-heading text-[21px] leading-[1.4]">{t("note")}</p>
              <p className="mt-0.5">
                <a
                  href="#ways"
                  className="inline-block py-[9px] text-base font-medium text-foreground underline underline-offset-[5px] hover:text-[#C2184B]"
                >
                  {t("link")}
                  <ArrowDownIcon />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
