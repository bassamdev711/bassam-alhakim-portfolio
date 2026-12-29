import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { getProjectSlug, projects } from "@/lib/portfolio-data";

const baseUrl = "https://bassam-alhakim-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...locales.map((locale) => ({
      url: `${baseUrl}/${locale}`,
      changeFrequency: "weekly" as const,
      priority: 1,
    })),
    ...projects.flatMap((project) => locales.map((locale) => ({
      url: `${baseUrl}/${locale}/projects/${getProjectSlug(project)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))),
  ];
}
