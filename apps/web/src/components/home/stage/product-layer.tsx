import type { Ref } from "react";
import { useTranslations } from "@niway-web/i18n";

export function ProductLayer({ layerRef }: { layerRef?: Ref<HTMLDivElement> }) {
  const t = useTranslations("stage.product");

  return (
    <div
      ref={layerRef}
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 0 0 1px #000",
      }}
    >
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        role="img"
        aria-label={t("imageLabel")}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect x="-40" y="-40" width="1280" height="780" rx="0" fill="#101011" stroke="none" />
        <path d="M-40 60.5 H1240 M320.5 60 V740" stroke="#262628" fill="none" />
        <rect x="24" y="18" width="26" height="26" rx="7" fill="#23D3EE" stroke="none" />
        <text
          x="37"
          y="37"
          fontSize="17"
          fill="#06282E"
          fontWeight="800"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("logoMark")}
        </text>
        <text
          x="60"
          y="38"
          fontSize="19"
          fill="#F2F2F2"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          letterSpacing="-0.3"
        >
          {t("brand")}
        </text>
        <text
          x="900"
          y="37"
          fontSize="16"
          fill="#A0A0A6"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("navWallet")}
        </text>
        <text
          x="990"
          y="37"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("navGroups")}
        </text>
        <path d="M990 48 H1044" stroke="#23D3EE" strokeWidth="2" />
        <rect x="1076" y="12" width="100" height="36" rx="18" fill="#18181A" stroke="#2C2C30" />
        <circle cx="1095" cy="30" r="11" fill="#123B42" />
        <text
          x="1095"
          y="35"
          fontSize="13"
          fill="#23D3EE"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("avatarInitial")}
        </text>
        <text
          x="1113"
          y="35"
          fontSize="14"
          fill="#B4B4BA"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("userName")}
        </text>
        <text
          x="24"
          y="98"
          fontSize="20"
          fill="#F2F2F2"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          letterSpacing="-0.4"
        >
          {t("groupsTitle")}
        </text>
        <text
          x="24"
          y="120"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("groupsActive")}
        </text>
        <rect x="24" y="134" width="204" height="56" rx="10" fill="#0F2A2F" stroke="#1F6470" />
        <rect x="36" y="146" width="32" height="32" rx="8" fill="#23D3EE" stroke="none" />
        <path
          d="M52 155 V169 M45 162 H59"
          stroke="#06282E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="80"
          y="167"
          fontSize="16"
          fill="#4FDDF2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("createGroup")}
        </text>
        <rect x="240" y="134" width="56" height="56" rx="10" fill="#151517" stroke="#2C2C30" />
        <text
          x="268"
          y="167"
          fontSize="13"
          fill="#A0A0A6"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("join")}
        </text>
        <rect x="24" y="206" width="62" height="28" rx="14" fill="#F2F2F2" stroke="none" />
        <text
          x="55.0"
          y="225"
          fontSize="14"
          fill="#111"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("filterAll")}
        </text>
        <rect x="94" y="206" width="68" height="28" rx="14" fill="#151517" stroke="#2C2C30" />
        <text
          x="128.0"
          y="225"
          fontSize="14"
          fill="#A0A0A6"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("filterYouOwe")}
        </text>
        <rect x="170" y="206" width="96" height="28" rx="14" fill="#151517" stroke="#2C2C30" />
        <text
          x="218.0"
          y="225"
          fontSize="14"
          fill="#A0A0A6"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("filterOwed")}
        </text>
        <rect x="24" y="248" width="272" height="40" rx="10" fill="#151517" stroke="#2C2C30" />
        <circle cx="43" cy="267" r="6" fill="none" stroke="#8A8A90" strokeWidth="1.6" />
        <path d="M47.5 271.5 L52 276" stroke="#8A8A90" strokeWidth="1.6" />
        <text
          x="62"
          y="273"
          fontSize="15"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("searchGroups")}
        </text>
        <rect x="0" y="304" width="320" height="78" rx="0" fill="#1C1C1F" stroke="none" />
        <rect x="0" y="304" width="3" height="78" rx="0" fill="#23D3EE" stroke="none" />
        <text
          x="24"
          y="338"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("groupBeach")}
        </text>
        <text
          x="24"
          y="360"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("peopleThree")}
        </text>
        <rect x="210.3" y="328" width="85.7" height="28" rx="14" fill="#11291F" stroke="#1F5A41" />
        <text
          x="253.15"
          y="347"
          fontSize="13"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("owedAmount")}
        </text>
        <text
          x="24"
          y="416"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("groupTrip")}
        </text>
        <text
          x="24"
          y="438"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("peopleFive")}
        </text>
        <rect x="203.0" y="406" width="93.0" height="28" rx="14" fill="#11291F" stroke="#1F5A41" />
        <text
          x="249.5"
          y="425"
          fontSize="13"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("tripAmount")}
        </text>
        <text
          x="24"
          y="494"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("groupApartment")}
        </text>
        <text
          x="24"
          y="516"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("peopleTwo")}
        </text>
        <rect x="224.9" y="484" width="71.1" height="28" rx="14" fill="#1A1A1C" stroke="#2C2C30" />
        <text
          x="260.45"
          y="503"
          fontSize="13"
          fill="#A0A0A6"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("settled")}
        </text>
        <text
          x="24"
          y="572"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("groupMovies")}
        </text>
        <text
          x="24"
          y="594"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("peopleTwo")}
        </text>
        <rect x="210.3" y="562" width="85.7" height="28" rx="14" fill="#11291F" stroke="#1F5A41" />
        <text
          x="253.15"
          y="581"
          fontSize="13"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("moviesAmount")}
        </text>
        <text
          x="24"
          y="650"
          fontSize="16"
          fill="#F2F2F2"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
        >
          {t("groupSoccer")}
        </text>
        <text
          x="24"
          y="672"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("peopleEight")}
        </text>
        <rect x="210.3" y="640" width="85.7" height="28" rx="14" fill="#2E1618" stroke="#6B2A2C" />
        <text
          x="253.15"
          y="659"
          fontSize="13"
          fill="#FF7B72"
          fontWeight="600"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("soccerAmount")}
        </text>
        <rect x="352" y="88" width="56" height="56" rx="12" fill="#1C1C1F" stroke="#2C2C30" />
        <text
          x="380"
          y="125"
          fontSize="22"
          fill="#FFB020"
          fontWeight="700"
          fontFamily="Geist Mono, monospace"
          textAnchor="middle"
        >
          {t("currency")}
        </text>
        <text
          x="424"
          y="113"
          fontSize="25"
          fill="#F2F2F2"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          letterSpacing="-0.6"
        >
          {t("groupBeach")}
        </text>
        <text
          x="424"
          y="138"
          fontSize="15"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("groupMeta")}
        </text>
        <rect x="1040" y="95" width="128" height="42" rx="21" fill="#23D3EE" stroke="none" />
        <text
          x="1104"
          y="121"
          fontSize="16"
          fill="#06282E"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("openGroup")}
        </text>
        <rect x="352" y="168" width="816" height="120" rx="14" fill="#10201A" stroke="#1F4A38" />
        <text
          x="376"
          y="203"
          fontSize="13"
          fill="#8FB3A4"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          letterSpacing="1"
        >
          {t("balanceLabel")}
        </text>
        <text
          x="374"
          y="258"
          fontSize="50"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist Mono, monospace"
          letterSpacing="-2"
        >
          {t("owedAmount")}
        </text>
        <rect x="352" y="308" width="398" height="360" rx="14" fill="#161618" stroke="#262628" />
        <rect x="770" y="308" width="398" height="360" rx="14" fill="#161618" stroke="#262628" />
        <text
          x="376"
          y="344"
          fontSize="13"
          fill="#8A8A90"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          letterSpacing="1"
        >
          {t("peopleHeading")}
        </text>
        <text
          x="794"
          y="344"
          fontSize="13"
          fill="#8A8A90"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          letterSpacing="1"
        >
          {t("activityHeading")}
        </text>
        <circle cx="396" cy="398" r="20" fill="#3A1628" />
        <text
          x="396"
          y="403"
          fontSize="14"
          fill="#FF7AB8"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("anaInitial")}
        </text>
        <text
          x="430"
          y="404"
          fontSize="18"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("ana")}
        </text>
        <text
          x="726"
          y="404"
          fontSize="18"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("anaBalance")}
        </text>
        <path d="M376 441 H726" stroke="#262628" />
        <circle cx="396" cy="484" r="20" fill="#261C45" />
        <text
          x="396"
          y="489"
          fontSize="14"
          fill="#B79BFF"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("luisInitial")}
        </text>
        <text
          x="430"
          y="490"
          fontSize="18"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("luis")}
        </text>
        <text
          x="726"
          y="490"
          fontSize="18"
          fill="#FF7B72"
          fontWeight="600"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("luisBalance")}
        </text>
        <path d="M376 527 H726" stroke="#262628" />
        <circle cx="396" cy="570" r="20" fill="#123B42" />
        <text
          x="396"
          y="575"
          fontSize="14"
          fill="#4FDDF2"
          fontWeight="700"
          fontFamily="Geist, sans-serif"
          textAnchor="middle"
        >
          {t("youInitial")}
        </text>
        <text
          x="430"
          y="576"
          fontSize="18"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("you")}
        </text>
        <text
          x="726"
          y="576"
          fontSize="18"
          fill="#3DDC97"
          fontWeight="600"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("owedAmount")}
        </text>
        <circle cx="799" cy="393" r="5" fill="#23D3EE" />
        <text
          x="818"
          y="398"
          fontSize="17"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("expenseTaxi")}
        </text>
        <text
          x="818"
          y="421"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("date")}
        </text>
        <text
          x="1144"
          y="399"
          fontSize="16"
          fill="#C4C4CA"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("amountTaxi")}
        </text>
        <path d="M794 441 H1144" stroke="#262628" />
        <circle cx="799" cy="479" r="5" fill="#23D3EE" />
        <text
          x="818"
          y="484"
          fontSize="17"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("expenseParking")}
        </text>
        <text
          x="818"
          y="507"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("date")}
        </text>
        <text
          x="1144"
          y="485"
          fontSize="16"
          fill="#C4C4CA"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("amountParking")}
        </text>
        <path d="M794 527 H1144" stroke="#262628" />
        <circle cx="799" cy="565" r="5" fill="#23D3EE" />
        <text
          x="818"
          y="570"
          fontSize="17"
          fill="#F2F2F2"
          fontWeight="500"
          fontFamily="Geist, sans-serif"
        >
          {t("expenseLunch")}
        </text>
        <text
          x="818"
          y="593"
          fontSize="14"
          fill="#8A8A90"
          fontWeight="400"
          fontFamily="Geist, sans-serif"
        >
          {t("date")}
        </text>
        <text
          x="1144"
          y="571"
          fontSize="16"
          fill="#C4C4CA"
          fontWeight="500"
          fontFamily="Geist Mono, monospace"
          textAnchor="end"
          letterSpacing="-0.5"
        >
          {t("amountLunch")}
        </text>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(115deg,rgba(255,255,255,.09) 0%,rgba(255,255,255,.03) 26%,transparent 26.3%)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,.06)",
        }}
      />
    </div>
  );
}
