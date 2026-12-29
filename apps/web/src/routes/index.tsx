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

export const Route = createFileRoute("/")({
  loader: async ({ parentMatchPromise }) => {
    const parent = await parentMatchPromise;
    return { locale: parent.loaderData?.locale ?? DEFAULT_LOCALE };
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? DEFAULT_LOCALE;
    const meta = messages[locale].meta;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:image:alt", content: meta.imageAlt },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
      ],
    };
  },
  component: HomePage,
});

function HomePage() {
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
      <SiteFooter />
    </div>
  );
}
