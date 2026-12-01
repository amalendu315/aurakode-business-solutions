import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  List,
  MessageCircle,
} from "lucide-react";
import { getGuide, guides } from "@/lib/guides";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import "../guides.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/guides/${slug}`,
  });
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const moreGuides = guides.filter((g) => g.slug !== slug).slice(0, 3);
  const pageUrl = `${SITE_URL}/guides/${slug}`;

  const guideJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: guide.title,
        description: guide.description,
        url: pageUrl,
        datePublished: "2026-12-01",
        dateModified: "2026-12-01",
        author: { "@id": `${SITE_URL}/#business` },
        publisher: { "@id": `${SITE_URL}/#business` },
        mainEntityOfPage: pageUrl,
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
          {
            "@type": "ListItem",
            position: 3,
            name: guide.eyebrow,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="ak-guides" id="main-content">
        {/* 1. LIGHT FROSTED ARTICLE HERO */}
        <section className="gd-hero">
          <div className="site-shell">
            <nav className="gd-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link href="/guides">Guides</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">{guide.eyebrow}</span>
            </nav>

            <div className="gd-article-hero-inner">
              <span className="gd-pill">
                <span className="gd-pulse" aria-hidden="true" />
                {guide.eyebrow}
              </span>
              <h1>{guide.title}</h1>
              <p>{guide.summary}</p>

              <div className="gd-article-meta">
                <span>
                  <Calendar size={14} aria-hidden="true" /> {guide.date}
                </span>
                <span>
                  <Clock size={14} aria-hidden="true" /> {guide.readTime}
                </span>
                <span>By AuraKode Business Solutions · Siliguri</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TWO-COLUMN READING LAYOUT + STICKY TOC */}
        <section className="gd-section gd-section-tint">
          <div className="site-shell">
            <div className="gd-article-layout">
              <article className="gd-article-main">
                <div className="gd-intro-box">{guide.intro}</div>

                {guide.sections.map((section, idx) => (
                  <section
                    className="gd-section-block"
                    key={section.heading}
                    id={`section-${idx + 1}`}
                  >
                    <h2>{section.heading}</h2>
                    <p>{section.content}</p>
                  </section>
                ))}

                {(guide.sources || guide.related) && (
                  <div className="gd-resources-grid">
                    {guide.sources && (
                      <section className="gd-resource-card">
                        <h2>Further reading</h2>
                        <ul>
                          {guide.sources.map((source) => (
                            <li key={source.href}>
                              <a
                                href={source.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>{source.label}</span>
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {guide.related && (
                      <nav
                        className="gd-resource-card"
                        aria-label="Related services and projects"
                      >
                        <h2>Put this into practice</h2>
                        <ul>
                          {guide.related.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href}>
                                <span>{item.label}</span>
                                <ArrowUpRight size={14} aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    )}
                  </div>
                )}

                {/* In-Article Obsidian Conversion Callout */}
                <div className="gd-cta-card">
                  <div className="gd-cta-copy">
                    <span className="gd-eyebrow gd-eyebrow-light">
                      WORK WITH AURAKODE
                    </span>
                    <h3>{guide.ctaTitle}</h3>
                    <p>{guide.ctaDescription}</p>
                  </div>
                  <div className="gd-cta-actions">
                    <Link className="gd-aqua-btn" href={guide.ctaHref}>
                      {guide.ctaLabel}{" "}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Sticky Desktop Table of Contents + Quick Help */}
              <aside className="gd-sidebar" aria-label="Article navigation">
                <nav className="gd-toc-card" aria-label="On this page">
                  <strong>
                    <List size={14} aria-hidden="true" /> On this page
                  </strong>
                  <ol>
                    {guide.sections.map((section, index) => (
                      <li key={section.heading}>
                        <a href={`#section-${index + 1}`}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          {section.heading.replace(/^\d+\.\s*/, "")}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="gd-side-cta">
                  <span className="gd-eyebrow gd-eyebrow-light">
                    NEED A QUICK ESTIMATE?
                  </span>
                  <strong>Talk directly with our Siliguri engineers.</strong>
                  <p>
                    Share your business goal on WhatsApp and get a clear scope
                    without sales fluff.
                  </p>
                  <a
                    className="gd-aqua-btn"
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden="true" /> Chat on
                    WhatsApp
                  </a>
                </div>
              </aside>
            </div>

            {/* More Guides Strip */}
            {moreGuides.length > 0 && (
              <div className="gd-more-wrap">
                <span className="gd-eyebrow">KEEP READING</span>
                <h2>More web design &amp; SEO guides.</h2>
                <div className="gd-grid">
                  {moreGuides.map((item) => (
                    <article className="gd-card" key={item.slug}>
                      <div className="gd-card-top">
                        <span className="gd-card-badge">{item.eyebrow}</span>
                        <span className="gd-card-time">{item.readTime}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      <div className="gd-card-footer">
                        <span className="gd-card-date">{item.date}</span>
                        <Link
                          className="gd-card-link"
                          href={`/guides/${item.slug}`}
                        >
                          Read guide{" "}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
