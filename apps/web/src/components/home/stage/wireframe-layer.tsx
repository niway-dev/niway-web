import type { Ref } from "react";
import { useTranslations } from "@niway-web/i18n";

export function WireframeLayer({ layerRef }: { layerRef: Ref<HTMLDivElement> }) {
  const t = useTranslations("stage.wireframe");

  return (
    <div ref={layerRef} className="stage-film">
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "6px 0 0 6px",
          overflow: "hidden",
          background:
            "linear-gradient(rgba(11,107,100,.1) 1px,transparent 1px) 0 0/20px 20px, linear-gradient(90deg,rgba(11,107,100,.1) 1px,transparent 1px) 0 0/20px 20px, #D9F3F0",
          boxShadow:
            "1px 0 0 rgba(255,255,255,.95), 2px 0 0 #7CCFC7, 4px 0 0 #5DBBB2, 8px 0 10px rgba(0,0,0,.5), 22px 6px 34px rgba(0,0,0,.45), 0 3px 0 #7CCFC7, 0 12px 18px -4px rgba(0,0,0,.35)",
        }}
      >
        <svg
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMin slice"
          role="img"
          aria-label={t("imageLabel")}
          style={{
            position: "absolute",
            left: "20px",
            top: "20px",
            width: "100cqw",
            height: "calc(100% - 40px)",
            display: "block",
            overflow: "visible",
          }}
        >
          <path d="M-60 60 H1260 M320 60 V760" fill="none" stroke="#0B6B64" strokeWidth="1.6" />
          <rect
            x="24"
            y="18"
            width="26"
            height="26"
            rx="3"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <path d="M24 18 L50 44 M50 18 L24 44" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="60"
            y="38"
            fontSize="18"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("logo")}
          </text>
          <text
            x="900"
            y="37"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("navWallet")}
          </text>
          <text
            x="990"
            y="37"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("navGroups")}
          </text>
          <path d="M990 47 H1044" fill="none" stroke="#0B6B64" strokeWidth="2.4" />
          <rect
            x="1076"
            y="12"
            width="100"
            height="36"
            rx="18"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <circle cx="1095" cy="30" r="10" fill="none" stroke="#0B6B64" strokeWidth="1.4" />
          <text
            x="1113"
            y="35"
            fontSize="14"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("user")}
          </text>
          <text
            x="24"
            y="98"
            fontSize="20"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupsTitle")}
          </text>
          <text
            x="24"
            y="120"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("groupsActive")}
          </text>
          <rect
            x="24"
            y="134"
            width="204"
            height="56"
            rx="8"
            fill="#BFE6E1"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="126"
            y="167"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("createGroup")}
          </text>
          <rect
            x="240"
            y="134"
            width="56"
            height="56"
            rx="8"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="268"
            y="167"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("join")}
          </text>
          <rect
            x="24"
            y="206"
            width="62"
            height="28"
            rx="14"
            fill="#BFE6E1"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="55.0"
            y="225"
            fontSize="14"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("filterAll")}
          </text>
          <rect
            x="94"
            y="206"
            width="68"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="128.0"
            y="225"
            fontSize="14"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("filterYouOwe")}
          </text>
          <rect
            x="170"
            y="206"
            width="96"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="218.0"
            y="225"
            fontSize="14"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("filterOwed")}
          </text>
          <rect
            x="24"
            y="248"
            width="272"
            height="40"
            rx="8"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="40"
            y="273"
            fontSize="15"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("searchGroups")}
          </text>
          <path d="M24 382 H296" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="24"
            y="338"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupBeach")}
          </text>
          <text
            x="24"
            y="360"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleThree")}
          </text>
          <rect
            x="203"
            y="328"
            width="93"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="249.5"
            y="347"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("owedAmount")}
          </text>
          <path d="M24 460 H296" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="24"
            y="416"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupTrip")}
          </text>
          <text
            x="24"
            y="438"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleFive")}
          </text>
          <rect
            x="196"
            y="406"
            width="100"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="246.0"
            y="425"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("tripAmount")}
          </text>
          <path d="M24 538 H296" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="24"
            y="494"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupApartment")}
          </text>
          <text
            x="24"
            y="516"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleTwo")}
          </text>
          <rect
            x="224"
            y="484"
            width="72"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="260.0"
            y="503"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("settled")}
          </text>
          <path d="M24 616 H296" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="24"
            y="572"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupMovies")}
          </text>
          <text
            x="24"
            y="594"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleTwo")}
          </text>
          <rect
            x="203"
            y="562"
            width="93"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="249.5"
            y="581"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("moviesAmount")}
          </text>
          <path d="M24 694 H296" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="24"
            y="650"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupSoccer")}
          </text>
          <text
            x="24"
            y="672"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleEight")}
          </text>
          <rect
            x="203"
            y="640"
            width="93"
            height="28"
            rx="14"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="249.5"
            y="659"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("soccerAmount")}
          </text>
          <rect
            x="352"
            y="88"
            width="56"
            height="56"
            rx="3"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <path
            d="M352 88 L408 144 M408 88 L352 144"
            fill="none"
            stroke="#0B6B64"
            strokeWidth="1.1"
          />
          <text
            x="424"
            y="113"
            fontSize="25"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
          >
            {t("groupBeach")}
          </text>
          <text
            x="424"
            y="138"
            fontSize="15"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("groupMeta")}
          </text>
          <rect
            x="1040"
            y="95"
            width="128"
            height="42"
            rx="21"
            fill="#BFE6E1"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="1104"
            y="121"
            fontSize="15"
            fill="#0A4F4A"
            fontWeight="600"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("openGroup")}
          </text>
          <rect
            x="352"
            y="168"
            width="816"
            height="120"
            rx="10"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="376"
            y="203"
            fontSize="15"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("balanceLabel")}
          </text>
          <text
            x="374"
            y="258"
            fontSize="50"
            fill="#0A4F4A"
            fontWeight="500"
            fontFamily="Geist Mono, monospace"
          >
            {t("owedAmount")}
          </text>
          <rect
            x="352"
            y="308"
            width="398"
            height="360"
            rx="10"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <rect
            x="770"
            y="308"
            width="398"
            height="360"
            rx="10"
            fill="#F4FCFB"
            stroke="#0B6B64"
            strokeWidth="1.6"
          />
          <text
            x="376"
            y="344"
            fontSize="15"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("peopleHeading")}
          </text>
          <text
            x="794"
            y="344"
            fontSize="15"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("activityHeading")}
          </text>
          <circle cx="396" cy="398" r="20" fill="none" stroke="#0B6B64" strokeWidth="1.6" />
          <text
            x="396"
            y="403"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("anaInitial")}
          </text>
          <text
            x="430"
            y="404"
            fontSize="18"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("ana")}
          </text>
          <text
            x="726"
            y="404"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("anaBalance")}
          </text>
          <path d="M376 441 H726" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <circle cx="396" cy="484" r="20" fill="none" stroke="#0B6B64" strokeWidth="1.6" />
          <text
            x="396"
            y="489"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("luisInitial")}
          </text>
          <text
            x="430"
            y="490"
            fontSize="18"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("luis")}
          </text>
          <text
            x="726"
            y="490"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("luisBalance")}
          </text>
          <path d="M376 527 H726" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <circle cx="396" cy="570" r="20" fill="none" stroke="#0B6B64" strokeWidth="1.6" />
          <text
            x="396"
            y="575"
            fontSize="13"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
            textAnchor="middle"
          >
            {t("youInitial")}
          </text>
          <text
            x="430"
            y="576"
            fontSize="18"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("you")}
          </text>
          <text
            x="726"
            y="576"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("owedAmount")}
          </text>
          <text
            x="794"
            y="398"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("expenseTaxi")}
          </text>
          <text
            x="794"
            y="421"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("date")}
          </text>
          <text
            x="1144"
            y="399"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("amountTaxi")}
          </text>
          <path d="M794 441 H1144" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="794"
            y="484"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("expenseParking")}
          </text>
          <text
            x="794"
            y="507"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("date")}
          </text>
          <text
            x="1144"
            y="485"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("amountParking")}
          </text>
          <path d="M794 527 H1144" fill="none" stroke="#0B6B64" strokeWidth="1.1" />
          <text
            x="794"
            y="570"
            fontSize="17"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("expenseLunch")}
          </text>
          <text
            x="794"
            y="593"
            fontSize="14"
            fill="#3F7F7A"
            fontWeight="400"
            fontFamily="Geist, sans-serif"
          >
            {t("date")}
          </text>
          <text
            x="1144"
            y="571"
            fontSize="16"
            fill="#0A4F4A"
            fontWeight="400"
            fontFamily="Geist Mono, monospace"
            textAnchor="end"
          >
            {t("amountLunch")}
          </text>
          <path
            d="M1000 184 V272 M993 184 H1007 M993 272 H1007"
            fill="none"
            stroke="#C2184B"
            strokeWidth="1.5"
          />
          <text
            x="1016"
            y="226"
            fontSize="15"
            fill="#C2184B"
            fontWeight="500"
            fontFamily="Geist, sans-serif"
          >
            {t("annotationBalance1")}
          </text>
          <text
            x="1016"
            y="246"
            fontSize="15"
            fill="#C2184B"
            fontWeight="500"
            fontFamily="Geist, sans-serif"
          >
            {t("annotationBalance2")}
          </text>
          <path
            d="M750 640 H770 M750 632 V648 M770 632 V648"
            fill="none"
            stroke="#C2184B"
            strokeWidth="1.5"
          />
          <text
            x="760"
            y="690"
            fontSize="14"
            fill="#C2184B"
            fontWeight="500"
            fontFamily="Geist Mono, monospace"
            textAnchor="middle"
          >
            {t("annotationPadding")}
          </text>
        </svg>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: "34px",
            background:
              "linear-gradient(90deg,transparent,rgba(255,255,255,.55) 70%,rgba(0,80,74,.14))",
          }}
        />
      </div>
    </div>
  );
}
