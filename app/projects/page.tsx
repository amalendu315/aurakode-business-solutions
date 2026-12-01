import Link from "next/link";
import { CatalogGrid } from "@/components/catalog-grid";
import styles from "@/components/catalog.module.css";
import { PageHero } from "@/components/page-hero";
import { projects } from "@/lib/projects";
import { buildMetadata, SITE_URL } from "@/lib/seo";

const description =
  "Explore case studies across B2B parts catalogs, spare-part search, and e-commerce. See the challenge, approach, and what shipped for each project.";
const pageUrl = `${SITE_URL}/projects`;

export const metadata = buildMetadata({
  title: "Projects & Case Studies",
  description,
  path: "/projects",
});

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "AuraKode Projects",
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${pageUrl}/${project.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: pageUrl },
      ],
    },
  ],
};

export default function ProjectsPage() {
  return (
    <main className={styles.page} id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        currentPage="Projects"
        eyebrow="SELECTED WORK"
        title={
          <>
            Projects and <em>case studies.</em>
          </>
        }
        description={description}
      />
      <section
        className={`site-shell ${styles.catalog}`}
        aria-labelledby="project-catalog"
      >
        <h2 id="project-catalog">Explore all projects</h2>
        <CatalogGrid
          items={projects}
          basePath="/projects"
          linkLabel="Read case study"
        />
        <div className={styles.contact}>
          <h2>Have a similar project in mind?</h2>
          <Link href="/contact">Talk through your project</Link>
        </div>
      </section>
    </main>
  );
}
