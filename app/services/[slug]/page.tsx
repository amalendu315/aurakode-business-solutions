import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { additionalGuides } from "@/lib/guides-additional";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import "./service.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};

  const cleanTitle = service.metaTitle.split(" | ")[0];

  return buildMetadata({
    title: cleanTitle,
    description: service.description,
    path: `/services/${slug}`,
    ogImage: service.image,
  });
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const otherServices = servicePages
    .filter((item) => item.slug !== slug)
    .slice(0, 4);
  const serviceName = service.metaTitle.split(" | ")[0];
  const pageUrl = `${SITE_URL}/services/${slug}`;
  const isExternalProof = service.proof.href?.startsWith("http") ?? false;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: serviceName,
        serviceType: service.eyebrow,
        description: service.description,
        url: pageUrl,
        image: service.image.startsWith("http")
          ? service.image
          : `${SITE_URL}${service.image}`,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: [
          { "@type": "City", name: "Siliguri" },
          { "@type": "City", name: "Darjeeling" },
          { "@type": "City", name: "Kalimpong" },
          { "@type": "City", name: "Gangtok" },
          { "@type": "State", name: "West Bengal" },
          { "@type": "Country", name: "India" },
        ],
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
            name: "Services",
            item: `${SITE_URL}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.eyebrow,
            item: pageUrl,
          },
        ],
      },
      ...(service.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className="service-page">
        <main id="main-content">
          {/* Editorial Dark Hero */}
          <section className="service-hero">
            <div className="service-shell">
              <nav className="service-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/#services">Services</Link>
                <span>/</span>
                <span aria-current="page">{service.eyebrow}</span>
              </nav>

              <div className="service-hero-grid">
                <div className="service-hero-copy">
                  <span className="service-eyebrow">
                    {service.eyebrow} · SILIGURI &amp; ACROSS INDIA
                  </span>
                  <h1>{service.title}</h1>
                  <p>{service.intro}</p>
                  <div className="service-actions">
                    <a
                      className="service-primary"
                      href={whatsappUrl(service.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      Discuss your project
                    </a>
                    <a className="service-secondary" href="#how-we-work">
                      See how we work
                    </a>
                  </div>
                </div>

                <div className="service-hero-image">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 850px) 100vw, 48vw"
                  />
                  <div className="service-hero-caption">
                    <span>SILIGURI · NORTH BENGAL · INDIA</span>
                    <span>{service.eyebrow}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Problems / Pain Points */}
          <section className="service-section service-problems">
            <div className="service-shell service-two-col">
              <div className="service-sticky">
                <span className="service-eyebrow">WHEN THIS WORK HELPS</span>
                <h2>Common bottlenecks we solve.</h2>
                <p>
                  If your current setup is holding back enquiries or organic
                  search visibility, this is where we focus first.
                </p>
              </div>
              <ul className="service-checklist">
                {service.problems.map((problem, index) => (
                  <li key={problem}>
                    <span className="service-list-num">0{index + 1}</span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Process / Approach */}
          <section
            className="service-section service-approach"
            id="how-we-work"
          >
            <div className="service-shell">
              <div className="service-section-head">
                <div>
                  <span className="service-eyebrow">OUR PROCESS</span>
                  <h2>How we deliver {service.eyebrow.toLowerCase()}.</h2>
                </div>
                <p>
                  Clear scope, reviewable stages, and practical engineering
                  tailored for businesses in Siliguri and across India.
                </p>
              </div>
              <div className="service-approach-grid">
                {service.approach.map((step, index) => (
                  <article key={step.title}>
                    <span className="service-step-num">STEP 0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Deliverables */}
          <section className="service-section service-deliverables">
            <div className="service-shell service-two-col">
              <div className="service-sticky">
                <span className="service-eyebrow">WHAT YOU GET</span>
                <h2>Scope &amp; deliverables built for growth.</h2>
                <p>{service.result}</p>
              </div>
              <ul className="service-deliverable-grid">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Proof / Case Study */}
          <section className="service-section service-proof">
            <div className="service-shell">
              <div className="service-proof-card">
                <div>
                  <span className="service-eyebrow">LIVE PROOF</span>
                  <h2>{service.proof.title}</h2>
                </div>
                <div className="service-proof-body">
                  <p>{service.proof.copy}</p>
                  {service.proof.href &&
                    (isExternalProof ? (
                      <a
                        className="service-proof-link"
                        href={service.proof.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Explore {service.proof.title}{" "}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        className="service-proof-link"
                        href={service.proof.href}
                      >
                        Read the {service.proof.title} case study{" "}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="service-section service-faq">
            <div className="service-shell service-two-col">
              <div className="service-sticky">
                <span className="service-eyebrow">COMMON QUESTIONS</span>
                <h2>{service.eyebrow} FAQs.</h2>
                <p>
                  Straight answers on scope, timelines, and working with
                  AuraKode in Siliguri or remotely across India.
                </p>
              </div>
              <div className="service-faq-list">
                {service.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Cross-Linking to Other Services (Internal SEO Hub) */}
          {otherServices.length > 0 && (
            <section className="service-section service-related">
              <div className="service-shell">
                <span className="service-eyebrow">
                  MORE SERVICES IN SILIGURI
                </span>
                <h2>Connect the rest of your growth system.</h2>
                <div className="service-related-grid">
                  {otherServices.map((item) => (
                    <Link
                      className="service-related-card"
                      key={item.slug}
                      href={`/services/${item.slug}`}
                    >
                      <span>{item.eyebrow}</span>
                      <h3>{item.metaTitle.split(" | ")[0]}</h3>
                      <p>{item.description}</p>
                      <span className="service-related-cta">
                        Explore {item.eyebrow.toLowerCase()}{" "}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {additionalGuides.some((guide) => guide.related?.some((item) => item.href === `/services/${slug}`)) && <section className="service-section service-reading"><div className="service-shell"><span className="service-eyebrow">PLAN YOUR PROJECT</span><h2>Useful guides before you begin.</h2><ul>{additionalGuides.filter((guide) => guide.related?.some((item) => item.href === `/services/${slug}`)).map((guide) => <li key={guide.slug}><Link href={`/guides/${guide.slug}`}>{guide.title}</Link><p>{guide.summary}</p></li>)}</ul></div></section>}

          {/* Closing Conversion CTA */}
          <section className="service-close">
            <div className="service-shell service-close-inner">
              <span className="service-eyebrow">START A CONVERSATION</span>
              <h2>
                Ready to plan your {service.eyebrow.toLowerCase()} project?
              </h2>
              <p>
                A rough brief is enough. Share your goals on WhatsApp or via our{" "}
                <Link href="/contact">contact page</Link> and we’ll map out a
                clear scope and timeline before work begins.
              </p>
              <div className="service-close-actions">
                <a
                  className="service-primary"
                  href={whatsappUrl(service.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Chat with AuraKode on WhatsApp
                </a>
                <Link className="service-secondary" href="/contact">
                  View contact details
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
