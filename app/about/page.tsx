import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { AboutExperience } from "@/components/about/AboutExperience";
import "./about.css";

export const metadata = buildMetadata({
  title: "About Our Web Design, Branding & SEO Team in Siliguri",
  description:
    "Meet AuraKode, a website design company in Siliguri building websites, custom software, and brand identities for businesses across India.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutExperience />
    </>
  );
}
