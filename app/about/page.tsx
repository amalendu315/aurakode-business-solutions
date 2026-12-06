import { JsonLd } from "@/components/json-ld";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { AboutExperience } from "@/components/about/AboutExperience";
import "./about.css";

export const metadata = buildMetadata({
  title: "About Our Web Design & Digital Marketing Team in Siliguri",
  description:
    "Meet AuraKode’s Siliguri team for web design, custom software, branding, local SEO, and social media marketing across India.",
  path: "/about",
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: `About ${SITE_NAME}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <AboutExperience />
    </>
  );
}
