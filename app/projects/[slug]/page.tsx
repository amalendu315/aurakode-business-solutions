import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import "./project.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.name} — ${project.category} Case Study`,
    description: `${project.summary} Built by AuraKode in Siliguri (${project.role}). Explore the architecture, key features, and live website.`,
    path: `/projects/${slug}`,
    ogImage: project.image,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject =
    projects[
      (projects.findIndex(({ slug: item }) => item === slug) + 1) %
        projects.length
    ];

  const pageUrl = `${SITE_URL}/projects/${slug}`;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#case-study`,
        name: `${project.name} — ${project.category}`,
        url: pageUrl,
        sameAs: project.liveUrl,
        image: project.image.startsWith("http")
          ? project.image
          : `${SITE_URL}${project.image}`,
        description: project.summary,
        genre: project.category,
        creator: { "@id": `${SITE_URL}/#business` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en-IN",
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
            name: "Selected work",
            item: `${SITE_URL}/#real-work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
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
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main
        className={`project-detail project-detail--${slug}`}
        id="main-content"
      >
        <section className="project-hero">
          <div className="site-shell">
            <nav className="project-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/#real-work">Selected work</Link>
              <span>/</span>
              <span aria-current="page">{project.name}</span>
            </nav>
            <div className="project-hero-grid">
              <div className="project-hero-copy">
                <span className="project-kicker">
                  CASE STUDY / {project.category}
                </span>
                <h1>
                  {project.name}
                  <span className="project-title-dot">.</span>
                </h1>
                <p className="project-lead">{project.summary}</p>
                <div className="project-actions">
                  <a
                    className="project-live"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore live website{" "}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                  <Link className="project-back" href="/#real-work">
                    <ArrowLeft size={17} aria-hidden="true" /> All projects
                  </Link>
                </div>
              </div>
              <div className="project-visual">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 850px) 100vw, 48vw"
                />
                <div className="project-visual-caption">
                  <span>LIVE CASE STUDY</span>
                  <span>{project.name.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="project-story">
          <div className="site-shell project-story-grid">
            <div className="project-story-label">
              <span className="project-kicker">THE PROJECT</span>
              <h2>Project scope &amp; build.</h2>
              <p className="project-role">{project.role}</p>
            </div>
            <div className="project-story-content">
              <p>{project.intro}</p>
              <strong>{project.focus}</strong>
            </div>
          </div>
        </section>

        <section className="project-details">
          <div className="site-shell">
            <div className="project-section-heading">
              <span className="project-kicker">THE ARCHITECTURE</span>
              <h2>Key features &amp; UX.</h2>
            </div>
            <div className="project-detail-grid">
              {project.details.map((detail) => (
                <article key={detail.number}>
                  <span>{detail.number}</span>
                  <h3>{detail.title}</h3>
                  <p>{detail.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion & Internal Link Bridge to Core Service Pages */}
        <section className="project-cta">
          <div className="site-shell project-cta-inner">
            <div>
              <span className="project-kicker">BUILD SOMETHING SIMILAR</span>
              <h2>Need a fast website or custom catalog for your business?</h2>
              <p>
                AuraKode builds search-ready websites, e-commerce storefronts,
                and business systems for companies in Siliguri, North Bengal,
                and across India.
              </p>
              <div className="project-cta-links">
                <Link href="/services/website-design-siliguri">
                  Website design in Siliguri
                </Link>
                <span>·</span>
                <Link href="/services/seo-siliguri">Organic SEO services</Link>
                <span>·</span>
                <Link href="/services/branding-siliguri">
                  Brand identity design
                </Link>
              </div>
            </div>
            <Link className="project-live" href="/contact">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="project-next">
          <div className="site-shell project-next-inner">
            <div>
              <span className="project-kicker">KEEP EXPLORING</span>
              <h2>Next case study: {nextProject.name}</h2>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              aria-label={`Read the ${nextProject.name} case study`}
            >
              <span>Explore {nextProject.name}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
