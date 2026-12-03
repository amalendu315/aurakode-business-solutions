import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { PlanningWorkbench } from "@/components/tools/planning-workbench";
import { ServiceDemoPanel } from "@/components/tools/service-demo-lab";
import { recommendationHref, recommendations } from "@/lib/project-recommendations";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { serviceDemos } from "@/lib/service-demos";
import { planningTools } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...planningTools, ...serviceDemos].map(({ slug }) => ({ slug }));
}

function findTool(slug: string) {
  const demo = serviceDemos.find((item) => item.slug === slug);
  if (demo) return { name: `${demo.label} demo`, title: `${demo.label} Demo`, description: demo.description, demo };

  const planner = planningTools.find((item) => item.slug === slug);
  if (planner) return { name: planner.name, title: `${planner.name} — Free Tool`, description: planner.description, demo: undefined };
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tool = findTool(slug);

  return tool
    ? buildMetadata({
        title: tool.title,
        description: tool.description,
        path: `/tools/${slug}`,
      })
    : {};
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = findTool(slug);
  if (!tool) notFound();

  const { name, demo } = tool;
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
      { "@type": "ListItem", position: 3, name, item: `${SITE_URL}/tools/${slug}` },
    ],
  };

  return (
    <main className="tools-page" id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <PageHero
        currentPage={name}
        parent={{ href: "/tools", label: "Tools" }}
        eyebrow={demo ? "INTERACTIVE EXAMPLE" : "FREE PLANNING TOOL"}
        title={<>{demo?.title ?? name}<em>.</em></>}
        description={tool.description}
        details={demo ? "Sample business · Free to try" : "Free to use · No signup"}
        actions={demo ? [{ href: "#try-example", label: "Try this example" }] : undefined}
      />
      {demo ? (
        <div className="site-shell demo-standalone" id="try-example">
          <ServiceDemoPanel demo={demo} />
          <div className="demo-next">
            <div>
              <h2>Use this idea for your business</h2>
              <p>{recommendations[demo.id].steps[0]}</p>
            </div>
            <div>
              <Link href={recommendationHref(demo.id)}>
                {recommendations[demo.id].action} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href={`/services/${demo.serviceSlug}`}>See how AuraKode can help</Link>
            </div>
          </div>
        </div>
      ) : (
        <PlanningWorkbench slug={slug} />
      )}
      <nav className="tools-other site-shell" aria-label="Related tools">
        <Link href="/tools">All tools and demos ↗</Link>
        {demo
          ? serviceDemos.filter((item) => item.slug !== slug).map((item) => (
              <Link href={`/tools/${item.slug}`} key={item.slug}>{item.label} demo ↗</Link>
            ))
          : planningTools.filter((item) => item.slug !== slug).map((item) => (
              <Link href={`/tools/${item.slug}`} key={item.slug}>{item.name} ↗</Link>
            ))}
      </nav>
    </main>
  );
}
