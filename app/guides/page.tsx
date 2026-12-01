import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  MapPin,
  MessageCircle,
  SearchCheck,
  Zap,
} from "lucide-react";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { guides } from "@/lib/guides";
import { whatsappUrl } from "@/lib/whatsapp";
import { GuidesExplorer } from "@/components/guides/GuidesExplorer";
import "./guides.css";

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
  const guideCards = guides.map(
    ({ slug, eyebrow, title, summary, date, readTime }) => ({
      slug,
      eyebrow,
      title,
      summary,
      date,
      readTime,
    }),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(guidesHubJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="ak-guides" id="main-content">
        {/* 1. LIGHT FROSTED HERO */}
        <section className="gd-hero">
          <div className="site-shell">
            <nav className="gd-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">Guides</span>
            </nav>

            <div className="gd-hero-center">
              <span className="gd-pill">
                <span className="gd-pulse" aria-hidden="true" />
                EXPERT INSIGHTS &amp; BUYER GUIDES · SILIGURI &amp; INDIA
              </span>
              <h1>
                Practical guides on web design,{" "}
                <em>SEO &amp; digital growth.</em>
              </h1>
              <p>
                Straightforward, in-depth breakdowns on website pricing, organic
                Google rankings, Next.js performance, and digital systems for
                businesses in Siliguri and across India.
              </p>
            </div>

            <div className="gd-kpi-grid">
              <div className="gd-kpi-card">
                <div className="gd-kpi-icon">
                  <BookOpen size={18} aria-hidden="true" />
                </div>
                <strong>{String(guides.length).padStart(2, "0")}</strong>
                <span>In-Depth Buyer Guides</span>
              </div>
              <div className="gd-kpi-card">
                <div className="gd-kpi-icon">
                  <SearchCheck size={18} aria-hidden="true" />
                </div>
                <strong>Organic</strong>
                <span>Zero-Ad SEO Playbooks</span>
              </div>
              <div className="gd-kpi-card">
                <div className="gd-kpi-icon">
                  <Zap size={18} aria-hidden="true" />
                </div>
                <strong>Next.js</strong>
                <span>Speed &amp; Architecture</span>
              </div>
              <div className="gd-kpi-card">
                <div className="gd-kpi-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <strong>Local</strong>
                <span>Siliguri &amp; North Bengal</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FILTERABLE GUIDES EXPLORER + DARK GLASS CTA */}
        <section className="gd-section gd-section-light">
          <div className="site-shell">
            <div className="gd-head-row">
              <div>
                <span className="gd-eyebrow">ALL GUIDES ({guides.length})</span>
                <h2>
                  Everything you need to know <em>before your next project.</em>
                </h2>
              </div>
            </div>

            <GuidesExplorer guides={guideCards} />

            <div className="gd-cta-card">
              <div className="gd-cta-copy">
                <span className="gd-eyebrow gd-eyebrow-light">
                  START A CONVERSATION
                </span>
                <h2>Have a specific question about your project?</h2>
                <p>
                  Skip the reading and tell us what you want to build or
                  improve. We&apos;ll give you a clear, honest assessment.
                </p>
              </div>
              <div className="gd-cta-actions">
                <a
                  className="gd-aqua-btn"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Chat on
                  WhatsApp
                </a>
                <Link className="gd-outline-btn" href="/contact">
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
