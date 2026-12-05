import Link from "next/link";
import { CatalogGrid } from "@/components/catalog-grid";
import { PageHero } from "@/components/page-hero";
import { PricingSummary } from "@/components/pricing";
import styles from "@/components/catalog.module.css";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";

const description =
  "Explore website design, e-commerce, custom business software, branding, local SEO, and hospitality websites from AuraKode in Siliguri.";

export const metadata = buildMetadata({
  title: "Web Design, Software, Branding & SEO Services",
  description,
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "AuraKode Services",
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: servicePages.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.name,
          url: `${SITE_URL}/services/${service.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/services`,
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <main className={styles.page} id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        currentPage="Services"
        eyebrow="AURAKODE SERVICES · SILIGURI & ACROSS INDIA"
        title={
          <>
            Digital services for <em>growing businesses.</em>
          </>
        }
        description="Find the right service for your next project, from launching a website or store to improving search visibility or streamlining how your team works."
      />

      <PricingSummary />

      <section
        className={`site-shell ${styles.catalog}`}
        aria-labelledby="service-catalog"
      >
        <h2 id="service-catalog">Explore all services</h2>
        <CatalogGrid
          items={servicePages}
          basePath="/services"
          linkLabel="View service details"
        />

        <div className={styles.contact}>
          <h2>Need help choosing a service?</h2>
          <Link href="/tools#service-demos">Try our interactive service demos</Link>
        </div>
      </section>
    </main>
  );
}
