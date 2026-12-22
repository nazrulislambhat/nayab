import { Contact } from "@/components/Contact";
import { Estimator } from "@/components/Estimator";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { MaterialTicker, StudioMarquee } from "@/components/Marquees";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { Work } from "@/components/Work";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  knowsAbout: ["Interior design", "Architectural design", "Construction", "Bespoke joinery"],
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <MaterialTicker />
        <Intro />
        <Work />
        <StudioMarquee />
        <Services />
        <Process />
        <Estimator />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
