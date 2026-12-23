import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { projects, services } from "@/lib/content";
import { site } from "@/lib/site";

// One page for now. Its photos are listed so they can appear in image search.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const images = [...new Set(["/images/hero-living.jpg", ...projects.map((p) => p.image), ...services.map((s) => s.image)])];

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: images.map((src) => `${site.url}${src}`),
    },
  ];
}
