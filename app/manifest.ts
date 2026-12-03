import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: SITE_NAME,
    short_name: "AuraKode",
    description: "Explore AuraKode services, find a project starting point, and try interactive demos.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0a1a2d",
    theme_color: "#0a1a2d",
    icons: [192, 512].map((size) => ({
      src: `/brand/aurakode-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
