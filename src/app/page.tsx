import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Process } from "@/components/Process";
import { FxSection, SectionFxProvider } from "@/components/SectionFx";
import { Services } from "@/components/Services";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { Work } from "@/components/Work";
import { homeStructuredData } from "@/lib/structured-data";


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
      <SectionFxProvider>
        <main id="main" className="flex-1">
          <FxSection index={0}>
            <Hero />
          </FxSection>
          <FxSection index={1}>
            <Approach />
          </FxSection>
          <FxSection index={2}>
            <Services />
          </FxSection>
          <FxSection index={3}>
            <Work />
          </FxSection>
          <FxSection index={4}>
            <Process />
          </FxSection>
          <FxSection index={5}>
            <Contact />
          </FxSection>
        </main>
        <FxSection index={6}>
          <Footer />
        </FxSection>
      </SectionFxProvider>
      <WhatsAppWidget />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
