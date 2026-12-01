import Link from "next/link";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { locationPages } from "@/lib/locations";

export const metadata = buildMetadata({
  title: "Service Areas Across Siliguri, North Bengal, Sikkim & West Bengal",
  description:
    "Based in Siliguri, AuraKode builds fast Next.js websites, custom business software, branding, and organic SEO for businesses in Darjeeling, Kalimpong, Gangtok, Kolkata, Jalpaiguri, and across West Bengal.",
  path: "/locations",
});

const locationsHubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/locations#webpage`,
      url: `${SITE_URL}/locations`,
      name: `Service Areas — ${SITE_NAME}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Locations",
          item: `${SITE_URL}/locations`,
        },
      ],
    },
  ],
};

export default function LocationsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationsHubJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <section className="info-hero info-document-hero">
          <div className="site-shell">
            <span className="info-eyebrow">
              SERVICE AREAS · SILIGURI &amp; BEYOND
            </span>
            <h1>
              Serving Siliguri, North Bengal, Sikkim <em>&amp; West Bengal.</em>
            </h1>
            <p>
              AuraKode Business Solutions is headquartered in Siliguri, West
              Bengal, and partners with businesses across the hills, plains,
              Kolkata, pan-India, and international markets.
            </p>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell">
            <span className="info-eyebrow">REGIONAL HUBS</span>
            <h2>Explore how we help businesses in your region.</h2>
            <div className="info-card-grid">
              {locationPages.map((loc) => (
                <article key={loc.slug}>
                  <h3>{loc.region}</h3>
                  <p>{loc.description}</p>
                  <Link href={`/locations/${loc.slug}`}>
                    Explore {loc.region} services
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="info-cta">
          <div className="site-shell">
            <span className="info-eyebrow">BASED IN SILIGURI</span>
            <h2>Looking for our core Siliguri services?</h2>
            <p>
              Explore our dedicated website design, e-commerce, custom software,
              branding, and organic SEO pages—or message us directly on
              WhatsApp.
            </p>
            <Link className="info-button" href="/contact">
              Contact AuraKode
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
