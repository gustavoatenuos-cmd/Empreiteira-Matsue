import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { publishableRegions } from "@/data/regions";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...publishableRegions().map((r) => ({
      url: `${site.url}/atendimento/${r.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/politica-de-privacidade`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/termos-de-uso`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
