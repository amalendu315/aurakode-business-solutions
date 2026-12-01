import type { MetadataRoute } from "next";
import { planningTools } from "@/lib/tools";
import { projects } from "@/lib/projects";
import { servicePages } from "@/lib/service-pages";
import { locationPages } from "@/lib/locations";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";

const SITE_UPDATED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/tools`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    ...planningTools.map(({ slug }) => ({ url: `${SITE_URL}/tools/${slug}`, lastModified: SITE_UPDATED, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/privacy-policy`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms-and-conditions`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.2 },
    {
      url: SITE_URL,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicePages.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...locationPages.map((location) => ({
      url: `${SITE_URL}/locations/${location.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/guides`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...guides.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
