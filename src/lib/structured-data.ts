import { services } from "./content";
import { isPlaceholder, site } from "./site";

/**
 * schema.org data for the home page. Fields that still hold placeholders are left out,
 * so search engines never index "[CITY]" or a bare social homepage.
 */
export function homeStructuredData() {
  const businessId = `${site.url}/#business`;
  const sameAs = Object.values(site.social).filter((url) => !isPlaceholder(url));

  const business: Record<string, unknown> = {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    url: site.url,
    description: site.description,
    slogan: site.tagline,
    email: site.email,
    logo: `${site.url}/brand/icon-512.png`,
    image: [`${site.url}/opengraph-image.jpg`, `${site.url}/images/hero-living.jpg`],
    knowsAbout: ["Interior design", "Architectural design", "Construction", "Bespoke joinery", "3D visualisation"],
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.body },
    })),
  };
  if (sameAs.length) business.sameAs = sameAs;
  if (!isPlaceholder(site.city)) business.areaServed = site.city;
  if (!isPlaceholder(site.studioAddress)) {
    business.address = {
      "@type": "PostalAddress",
      streetAddress: site.studioAddress,
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": businessId },
      },
      business,
    ],
  };
}
