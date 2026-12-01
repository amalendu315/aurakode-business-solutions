import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { getLocationPage, locationPages } from "@/lib/locations";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import "../locations.css";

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

  const otherLocations = locationPages.filter((loc) => loc.slug !== slug);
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

      <main className="ak-loc" id="main-content">
        {/* 1. SPLIT LIGHT-FROSTED HERO + OBSIDIAN COVERAGE CARD */}
        <section className="loc-hero">
          <div className="site-shell">
            <nav className="loc-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link href="/locations">Locations</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">{location.region}</span>
            </nav>

            <div className="loc-hero-split">
              <div className="loc-hero-copy">
                <span className="loc-pill">
                  <span className="loc-pulse" aria-hidden="true" />
                  {location.eyebrow}
                </span>
                <h1>{location.headline}</h1>
                <p>{location.intro}</p>

                <div className="loc-hero-actions">
                  <a
                    className="loc-dark-btn"
                    href={whatsappUrl(location.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={17} aria-hidden="true" /> Chat on
                    WhatsApp
                  </a>
                  <Link className="loc-secondary-btn" href="/locations">
                    All service areas
                  </Link>
                </div>
              </div>

              <aside
                className="loc-coverage-card"
                aria-label={`Areas served in ${location.region}`}
              >
                <div className="loc-coverage-head">
                  <span>
                    <Navigation size={13} aria-hidden="true" /> REGIONAL
                    COVERAGE
                  </span>
                  <em>ACTIVE</em>
                </div>

                <h2 className="loc-coverage-title">
                  Serving {location.region}
                </h2>

                <div className="loc-area-pills">
                  {location.localAreas.map((area) => (
                    <span key={area}>
                      <MapPin size={11} aria-hidden="true" />
                      {area}
                    </span>
                  ))}
                </div>

                <div className="loc-coverage-meta">
                  <div>
                    <span>Engineering HQ</span>
                    <strong>Siliguri, West Bengal</strong>
                  </div>
                  <div>
                    <span>Delivery Mode</span>
                    <strong>Local + Remote Sync</strong>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. LOCAL CONTEXT */}
        <section className="loc-section loc-section-light">
          <div className="site-shell loc-context-grid">
            <div>
              <span className="loc-eyebrow">LOCAL CONTEXT</span>
              <h2>{location.localContextTitle}</h2>
            </div>

            <div className="loc-context-card">
              <p>{location.localContextCopy}</p>
              <ul className="loc-context-checks">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Fast Next.js SSR on mobile 4G</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Structured local JSON-LD schema</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Direct WhatsApp &amp; call funnels</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>100% custom code ownership</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. KEY INDUSTRIES (DARK OBSIDIAN GLASS BAND) */}
        <section className="loc-section loc-section-dark">
          <div className="site-shell">
            <div className="loc-head-row">
              <div>
                <span className="loc-eyebrow loc-eyebrow-light">
                  WHO WE WORK WITH
                </span>
                <h2>
                  Key industries in <em>{location.region}.</em>
                </h2>
              </div>
              <p>
                Custom digital systems shaped around how local customers
                actually search, compare, and enquire in your market.
              </p>
            </div>

            <div className="loc-dark-grid">
              {location.industries.map((item, idx) => (
                <article className="loc-dark-card" key={item.title}>
                  <span className="loc-dark-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. RECOMMENDED SERVICES + OTHER REGIONS CROSS-LINKS */}
        <section className="loc-section loc-section-light">
          <div className="site-shell">
            <div className="loc-head-row">
              <div>
                <span className="loc-eyebrow">RECOMMENDED SERVICES</span>
                <h2>
                  Popular services for <em>{location.region}</em> businesses.
                </h2>
              </div>
              <Link className="loc-card-link" href="/#services">
                Explore all services{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="loc-three-grid">
              {location.recommendedServices.map((svc) => (
                <article className="loc-glass-card" key={svc.href}>
                  <h3>{svc.label}</h3>
                  <p>{svc.note}</p>
                  <Link className="loc-card-link" href={svc.href}>
                    Explore service{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>

            {otherLocations.length > 0 && (
              <div className="loc-other-strip">
                <strong>Also serving across the region</strong>
                <div className="loc-other-pills">
                  {otherLocations.map((loc) => (
                    <Link key={loc.slug} href={`/locations/${loc.slug}`}>
                      <MapPin size={13} aria-hidden="true" />
                      <span>{loc.region}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. REGIONAL FAQS + DARK GLASS CONVERSION CTA */}
        <section className="loc-section loc-section-tint">
          <div className="site-shell">
            <div className="loc-faq-layout">
              <div>
                <span className="loc-eyebrow">REGIONAL FAQS</span>
                <h2>Questions from {location.region} clients.</h2>
              </div>

              <div className="loc-faq-list">
                {location.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="loc-cta-card">
              <div className="loc-cta-copy">
                <span className="loc-eyebrow loc-eyebrow-light">
                  START YOUR PROJECT
                </span>
                <h2>Ready to grow your {location.region} business online?</h2>
                <p>
                  Share your current website or rough requirement on WhatsApp.
                  We’ll review your market and suggest the clearest first step.
                </p>
              </div>
              <div className="loc-cta-actions">
                <a
                  className="loc-aqua-btn"
                  href={whatsappUrl(location.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Start a
                  WhatsApp chat
                </a>
                <Link className="loc-outline-btn" href="/contact">
                  Contact AuraKode <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
