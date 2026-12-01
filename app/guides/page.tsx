import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { guides } from "@/lib/guides";

export const metadata = buildMetadata({
  title: "Siliguri Web Design & SEO Guides | AuraKode",
  description:
    "Practical buyer guides on website design costs, ranking on Google without ads, Next.js vs WordPress, homestay direct bookings, and B2B catalog websites by AuraKode.",
  path: "/guides",
});

const guidesHubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/guides#webpage`,
      url: `${SITE_URL}/guides`,
      name: `Expert Guides — ${SITE_NAME}`,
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
          name: "Guides",
          item: `${SITE_URL}/guides`,
        },
      ],
    },
  ],
};

export default function GuidesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(guidesHubJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <section className="info-hero info-document-hero">
          <div className="site-shell">
            <span className="info-eyebrow">EXPERT INSIGHTS &amp; GUIDES</span>
            <h1>
              Practical guides on web design, <em>SEO &amp; digital growth.</em>
            </h1>
            <p>
              Straightforward, in-depth breakdowns on website pricing, organic
              Google rankings, Next.js performance, and digital systems for
              businesses in Siliguri and across India.
            </p>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell">
            <span className="info-eyebrow">ALL GUIDES ({guides.length})</span>
            <h2>Everything you need to know before your next project.</h2>
            <div className="info-card-grid info-guide-grid">
              {guides.map((guide) => (
                <article
                  key={guide.slug}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div
                    className="info-guide-meta"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        opacity: 0.65,
                      }}
                    >
                      {guide.date} · {guide.readTime}
                    </span>
                    <span
                      style={{
                        padding: "0.2rem 0.5rem",
                        borderRadius: "999px",
                        border:
                          "1px solid color-mix(in srgb, currentColor 15%, transparent)",
                        fontSize: "0.7rem",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {guide.eyebrow}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      lineHeight: "1.3",
                      margin: "0 0 0.75rem",
                    }}
                  >
                    {guide.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 1.5rem",
                      fontSize: "0.92rem",
                      lineHeight: "1.6",
                      opacity: 0.85,
                      flex: 1,
                    }}
                  >
                    {guide.summary}
                  </p>
                  <Link
                    href={`/guides/${guide.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                    }}
                  >
                    Read full guide{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="info-cta">
          <div className="site-shell">
            <span className="info-eyebrow">START A CONVERSATION</span>
            <h2>Have a specific question about your project?</h2>
            <p>
              Skip the reading and tell us what you want to build or improve.
              We&apos;ll give you a clear, honest assessment.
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
