import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { getProject, projects } from "@/lib/projects";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { b2bCataloguePath } from "@/lib/service-pages";
import { serviceDemos } from "@/lib/service-demos";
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
    description: project.summary,
    path: `/projects/${slug}`,
    ogImage: project.image,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const demo = serviceDemos.find(({ id }) => id === project.demo);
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
            name: "Projects",
            item: `${SITE_URL}/projects`,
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
        <PageHero
          currentPage={project.name}
          parent={{ href: "/projects", label: "Projects" }}
          eyebrow={`CASE STUDY · ${project.category}`}
          title={<em>{project.name}.</em>}
          description={project.summary}
          actions={[
            {
              href: project.liveUrl,
              label: "Explore live website",
              newTab: true,
            },
            { href: "/projects", label: "All projects" },
          ]}
          image={{
            src: project.image,
            alt: project.imageAlt,
            caption: ["LIVE CASE STUDY", project.name.toUpperCase()],
          }}
        />

        <section className="project-story">
          <div className="site-shell project-story-grid">
            <div className="project-story-label">
              <h2>Project scope and role</h2>
              <p className="project-role">{project.role}</p>
            </div>
            <div className="project-story-content">
              <div>
                <h3>The challenge</h3>
                <p>{project.challenge}</p>
              </div>
              <div>
                <h3>The approach</h3>
                <p>{project.approach}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="project-details">
          <div className="site-shell">
            <div className="project-section-heading">
              <h2>What shipped</h2>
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
                {slug === "conequiparts" && (
                  <>
                    <Link href={b2bCataloguePath}>B2B product catalogue development</Link>
                    <span>·</span>
                  </>
                )}
                <Link href="/services/website-design-siliguri">
                  Website design in Siliguri
                </Link>
                <span>·</span>
                <Link href="/services/seo-siliguri">Organic SEO services</Link>
                <span>·</span>
                <Link href="/services/branding-siliguri">
                  Brand identity design
                </Link>
                {demo && (
                  <>
                    <span>·</span>
                    <Link href={`/tools/${demo.slug}`}>Try the {demo.label.toLowerCase()} demo</Link>
                  </>
                )}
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
