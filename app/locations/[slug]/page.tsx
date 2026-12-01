import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocationPage, locationPages } from "@/lib/locations";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locationPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationPage(slug);
  if (!location) return {};

  return buildMetadata({
    title: location.metaTitle,
    description: location.description,
    path: `/locations/${slug}`,
  });
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const location = getLocationPage(slug);
  if (!location) notFound();

  const pageUrl = `${SITE_URL}/locations/${slug}`;

  const locationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Web Design, Software & SEO for ${location.region}`,
        description: location.description,
        url: pageUrl,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: location.localAreas.map((area) => ({
          "@type": "Place",
          name: area,
        })),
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
          {
            "@type": "ListItem",
            position: 3,
            name: location.region,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: location.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <section className="info-hero info-document-hero">
          <div className="site-shell">
            <nav className="info-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/locations">Locations</Link><span>/</span><span aria-current="page">{location.region}</span></nav>
            <span className="info-eyebrow">{location.eyebrow}</span>
            <h1>{location.headline}</h1>
            <p>{location.intro}</p>
            <div
              className="info-hero-actions"
              style={{
                marginTop: "1.75rem",
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <a
                className="info-button"
                href={whatsappUrl(location.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <Link
                href="/locations"
                style={{
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                All service areas
              </Link>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell info-two-col">
            <div>
              <span className="info-eyebrow">LOCAL CONTEXT</span>
              <h2>{location.localContextTitle}</h2>
              <div
                className="info-area-pills"
                aria-label={`Areas served in ${location.region}`}
              >
                {location.localAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>
            <div className="info-prose">
              <p>{location.localContextCopy}</p>
            </div>
          </div>
        </section>

        <section className="info-section info-soft">
          <div className="site-shell">
            <span className="info-eyebrow">WHO WE WORK WITH</span>
            <h2>Key industries in {location.region}.</h2>
            <div className="info-card-grid">
              {location.industries.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell">
            <span className="info-eyebrow">RECOMMENDED SERVICES</span>
            <h2>Popular services for {location.region} businesses.</h2>
            <div className="info-card-grid">
              {location.recommendedServices.map((svc) => (
                <article key={svc.href}>
                  <h3>{svc.label}</h3>
                  <p>{svc.note}</p>
                  <Link href={svc.href}>Explore service</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="info-section info-soft">
          <div className="site-shell info-two-col">
            <div>
              <span className="info-eyebrow">REGIONAL FAQS</span>
              <h2>Questions from {location.region} clients.</h2>
            </div>
            <div className="info-prose">
              {location.faqs.map((faq) => (
                <details
                  key={faq.question}
                  style={{
                    padding: "1rem 0",
                    borderBottom:
                      "1px solid color-mix(in srgb, currentColor 14%, transparent)",
                  }}
                >
                  <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                    {faq.question}
                  </summary>
                  <p style={{ marginTop: "0.75rem" }}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="info-cta">
          <div className="site-shell">
            <span className="info-eyebrow">START YOUR PROJECT</span>
            <h2>Ready to grow your {location.region} business online?</h2>
            <p>
              Share your current website or rough requirement on WhatsApp. We’ll
              review your market and suggest the clearest first step.
            </p>
            <a
              className="info-button"
              href={whatsappUrl(location.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a WhatsApp chat
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
