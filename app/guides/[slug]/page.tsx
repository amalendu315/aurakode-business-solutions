import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/lib/guides";
import { buildMetadata, SITE_URL } from "@/lib/seo";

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

      <main className="info-page" id="main-content">
        <section className="info-hero info-document-hero">
          <div className="site-shell">
            <nav
              className="info-breadcrumb"
              aria-label="Breadcrumb"
              style={{ marginBottom: "24px" }}
            >
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/guides">Guides</Link>
              <span>/</span>
              <span aria-current="page">{guide.eyebrow}</span>
            </nav>
            <span className="info-eyebrow">
              {guide.eyebrow} · {guide.date} · {guide.readTime}
            </span>
            <h1
              style={{
                fontSize: "clamp(32px, 4.5vw, 56px)",
                lineHeight: "1.1",
              }}
            >
              {guide.title}
            </h1>
            <p style={{ maxWidth: "700px", marginTop: "1rem" }}>
              {guide.summary}
            </p>
          </div>
        </section>

        <article
          className="site-shell info-document info-guide-document"
          style={{ marginTop: "3rem", marginBottom: "3rem" }}
        >
          <p
            style={{
              fontSize: "1.15rem",
              lineHeight: "1.7",
              fontWeight: 500,
              marginBottom: "2.5rem",
            }}
          >
            {guide.intro}
          </p>

          <nav className="info-guide-toc" aria-label="On this page">
            <strong>On this page</strong>
            <ol>{guide.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>)}</ol>
          </nav>

          {guide.sections.map((section, idx) => (
            <section
              key={section.heading}
              id={`section-${idx + 1}`}
              style={{ marginBottom: "2.5rem" }}
            >
              <h2>{section.heading}</h2>
              <p style={{ fontSize: "1.02rem", lineHeight: "1.75" }}>
                {section.content}
              </p>
            </section>
          ))}

          {guide.sources && <section className="info-guide-resources"><h2>Further reading</h2><ul>{guide.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul></section>}
          {guide.related && <nav className="info-guide-resources" aria-label="Related services and projects"><h2>Put this into practice</h2><ul>{guide.related.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></nav>}

          {/* In-Article Conversion Callout Box */}
          <div
            style={{
              padding: "2rem",
              borderRadius: "16px",
              border:
                "1px solid color-mix(in srgb, currentColor 20%, transparent)",
              background: "color-mix(in srgb, currentColor 4%, transparent)",
              marginTop: "3rem",
            }}
          >
            <span className="info-eyebrow" style={{ marginBottom: "0.5rem" }}>
              WORK WITH AURAKODE
            </span>
            <h3 style={{ fontSize: "1.35rem", margin: "0 0 0.75rem" }}>
              {guide.ctaTitle}
            </h3>
            <p style={{ margin: "0 0 1.25rem", opacity: 0.85 }}>
              {guide.ctaDescription}
            </p>
            <Link className="info-button" href={guide.ctaHref}>
              {guide.ctaLabel}
            </Link>
          </div>

          <div className="info-doc-footer" style={{ marginTop: "3rem" }}>
            <span>Explore further:</span>
            <Link href="/guides">All Guides</Link>
            <Link href="/services/website-design-siliguri">Website Design</Link>
            <Link href="/services/seo-siliguri">SEO Services</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </article>
      </main>
    </>
  );
}
