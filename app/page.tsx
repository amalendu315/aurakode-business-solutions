import { JsonLd } from "@/components/json-ld";
import { AgencyHomeCompact } from "@/components/AgencyHomeCompact";
import { PricingSummary } from "@/components/pricing";
import { buildMetadata, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";
import { socialLinks } from "@/lib/social-links";
import { BUSINESS_PHONE } from "@/lib/whatsapp";
import "./compact.css";

export const metadata = buildMetadata({
  title: "Web Design & Digital Marketing in Siliguri | AuraKode",
  description:
    "AuraKode builds websites, online stores, and custom software in Siliguri and offers local SEO, social media marketing, and paid ads across India.",
  path: "/",
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "AuraKode",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/aurakode-icon.png`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      description:
        "Siliguri-based website design, custom software, and digital marketing studio offering brand identity, local SEO, social media management, and paid ads.",
      email: "admin@aurakode.in",
      telephone: BUSINESS_PHONE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Siliguri",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Siliguri" },
        { "@type": "City", name: "Darjeeling" },
        { "@type": "City", name: "Kalimpong" },
        { "@type": "City", name: "Gangtok" },
        { "@type": "State", name: "West Bengal" },
        { "@type": "Country", name: "India" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AuraKode Services",
        itemListElement: servicePages.map(({ name, slug }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/services/${slug}#service`,
            name,
            url: `${SITE_URL}/services/${slug}`,
          },
        })),
      },
      sameAs: socialLinks.flatMap(({ label, href }) => href && label !== "GitHub" ? [href] : []),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "AuraKode",
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <AgencyHomeCompact pricing={<PricingSummary />} />
    </>
  );
}
