import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { planningTools } from "@/lib/tools";
import { buildMetadata } from "@/lib/seo";
import { PlanningWorkbench } from "@/components/tools/planning-workbench";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return planningTools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tool = planningTools.find((item) => item.slug === slug);
  return tool
    ? buildMetadata({
        title: `${tool.name} — Free Tool | AuraKode`,
        description: tool.description,
        path: `/tools/${slug}`,
      })
    : {};
}
export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = planningTools.find((item) => item.slug === slug);
  if (!tool) notFound();
  return (
    <main className="tools-page" id="main-content">
      <PageHero
        currentPage={tool.name}
        parent={{ href: "/tools", label: "Tools" }}
        eyebrow="THE AURAKODE WORKBENCH"
        title={<>{tool.name}<em>.</em></>}
        description={tool.description}
        details="Free to use · No signup"
      />
      <PlanningWorkbench slug={slug} />
      <nav className="tools-other site-shell" aria-label="More planning tools">
        {planningTools
          .filter((item) => item.slug !== slug)
          .map((item) => (
            <Link href={`/tools/${item.slug}`} key={item.slug}>
              {item.name} ↗
            </Link>
          ))}
      </nav>
    </main>
  );
}
