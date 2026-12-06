import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { locationPages } from "@/lib/locations";
import { projects } from "@/lib/projects";
import { pricingPath } from "@/lib/pricing";
import { canonicalUrl } from "@/lib/seo";
import { serviceDemos } from "@/lib/service-demos";
import { servicePages } from "@/lib/service-pages";
import { planningTools } from "@/lib/tools";
import { websiteTemplates, websiteTemplatesPath } from "@/lib/website-templates";
import { softwareTemplates } from "@/lib/software-templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/contact",
    "/services",
    pricingPath,
    "/projects",
    "/locations",
    "/guides",
    "/tools",
    websiteTemplatesPath,
    "/privacy-policy",
    "/terms-and-conditions",
    ...servicePages.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...locationPages.map(({ slug }) => `/locations/${slug}`),
    ...planningTools.map(({ slug }) => `/tools/${slug}`),
    ...serviceDemos.map(({ slug }) => `/tools/${slug}`),
    ...websiteTemplates.map(({ slug }) => `${websiteTemplatesPath}/${slug}`),
    ...softwareTemplates.map(({ slug }) => `${websiteTemplatesPath}/${slug}`),
  ];

  return [
    ...paths.map((path) => ({ url: canonicalUrl(path) })),
    ...guides.map(({ slug, publishedOn, updatedOn }) => ({
      url: canonicalUrl(`/guides/${slug}`),
      lastModified: updatedOn ?? publishedOn,
    })),
  ];
}
