import { createFileRoute } from "@tanstack/react-router";
import { DEFAULT_LOCALE, messages } from "@niway-web/i18n";

import { AboutSection } from "../components/home/about";
import { ApproachSection } from "../components/home/approach";
import { ContactSection } from "../components/home/contact";
import { SiteFooter } from "../components/home/footer";
import { HomeHeader } from "../components/home/header";
import { HomeHero } from "../components/home/hero";
import { LabSection } from "../components/home/lab";
import { LayersSection } from "../components/home/layers";
import { ProcessSection } from "../components/home/process";

const ORGANIZATION_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Niway",
  legalName: "Niway S.A.C.",
  url: "https://niway.dev/",
  logo: "https://niway.dev/brand/niway-mark-color.png",
  email: "contact@niway.dev",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  sameAs: ["https://www.linkedin.com/company/106864455", "https://github.com/niway-dev"],
}).replace(/</g, "\\u003c");

export const Route = createFileRoute("/")({
  loader: async ({ parentMatchPromise }) => {
    const parent = await parentMatchPromise;
    return {
      locale: parent.loaderData?.locale ?? DEFAULT_LOCALE,
      year: new Date().getUTCFullYear(),
    };
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? DEFAULT_LOCALE;
    const meta = messages[locale].meta;
    const ogLocale = locale === "es" ? "es_PE" : "en_US";
    const ogAlternateLocale = locale === "es" ? "en_US" : "es_PE";
    return {
      links: [{ rel: "canonical", href: "https://niway.dev/" }],
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:url", content: "https://niway.dev/" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Niway" },
        { property: "og:locale", content: ogLocale },
        { property: "og:locale:alternate", content: ogAlternateLocale },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:image:alt", content: meta.imageAlt },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        { name: "twitter:image:alt", content: meta.imageAlt },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: ORGANIZATION_JSON_LD,
        },
      ],
    };
  },
  component: HomePage,
});

function HomePage() {
  const { year } = Route.useLoaderData();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <HomeHeader />
      <main
        id="inicio"
        tabIndex={-1}
        className="scroll-mt-[76px] focus:outline-none [@media(max-width:820px)]:scroll-mt-[136px]"
      >
        <HomeHero />
        <LayersSection />
        <ProcessSection />
        <ApproachSection />
        <LabSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter year={year} />
    </div>
  );
}
