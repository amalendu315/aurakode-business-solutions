import type { Metadata } from "next";

export const SITE_URL = "https://aurakode.in";
export const SITE_NAME = "AuraKode Business Solutions";
export const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
export const DEFAULT_OG_IMAGE = "/og-image.png";

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path.replace(/\/+$/, "")}`;
}

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  type = "website",
}: PageSeoInput): Metadata {
  const canonical = canonicalUrl(path);
  const searchTitle = title.endsWith(" | AuraKode") ? title : `${title} | AuraKode`;

  return {
    title: { absolute: searchTitle },
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImage,
          ...(ogImage === DEFAULT_OG_IMAGE ? { width: 1200, height: 630 } : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: canonicalUrl(path),
    })),
  };
}
