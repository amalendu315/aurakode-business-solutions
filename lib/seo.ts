import type { Metadata } from "next";

export const SITE_URL = "https://aurakode.in";
export const SITE_NAME = "AuraKode Business Solutions";
export const DEFAULT_OG_IMAGE = "/og-image.png"; // Create a 1200x630 image in /public

interface PageSeoInput {
  title: string;
  description: string;
  path: string; // e.g., "/services/web-development-siliguri"
  ogImage?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");

  return {
    title: { absolute: title.includes("AuraKode") ? title : `${title} | AuraKode` },
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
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
    ...(noIndex && {
      robots: { index: false, follow: false },
    }),
  };
}
