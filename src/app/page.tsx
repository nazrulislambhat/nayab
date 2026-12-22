import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Process } from "@/components/Process";
import { ServiceStack } from "@/components/ServiceStack";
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
      <Intro />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <ServiceStack />
        <Approach />
        <Work />
        <Process />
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
