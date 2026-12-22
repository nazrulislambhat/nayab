import { Contact } from "@/components/Contact";
import { Estimator } from "@/components/Estimator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Preloader } from "@/components/Preloader";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { ServiceTabs } from "@/components/ServiceTabs";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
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
      <Preloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <ServiceTabs />
        <Projects />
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
