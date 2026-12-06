import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, IndianRupee, ListChecks, Megaphone, Play, ScanLine } from "lucide-react";
import { ProjectFinder } from "@/components/tools/project-finder";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { serviceDemoIcons } from "@/components/tools/service-demo-icons";
import { marketingPricingPath, pricingPath } from "@/lib/pricing";
import { breadcrumbs, buildMetadata, canonicalUrl, SITE_URL } from "@/lib/seo";
import { serviceDemos } from "@/lib/service-demos";
import { planningTools } from "@/lib/tools";
import shortcuts from "./shortcuts.module.css";

export const metadata = buildMetadata({
  title: "Free Business Website Tools & Interactive Service Demos",
  description:
    "Plan a website, check launch readiness, or build a project brief. Explore sample business demos for websites, shops, branding, SEO, software and bookings.",
  path: "/tools",
});

const planningIcons = [ScanLine, ListChecks, FileText];
const toolsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: canonicalUrl("/tools"),
      name: "Free Business Planning Tools & Service Demos",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [...planningTools, ...serviceDemos].map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: "name" in tool ? tool.name : tool.title,
          url: canonicalUrl(`/tools/${tool.slug}`),
        })),
      },
    },
    breadcrumbs([{ name: "Tools", path: "/tools" }]),
  ],
};

export default function ToolsPage() {
  return (
    <main className="tools-page" id="main-content">
      <JsonLd data={toolsSchema} />
      <PageHero
        compactOnPhone
        currentPage="Tools"
        eyebrow="FREE TOOLS · NO SIGNUP"
        title={<>Figure out what your <em>business needs.</em></>}
        description="Get a first step, try a sample, or make a plan you can keep. Free to use, with no signup."
      />
      <ProjectFinder />
      <nav className={`site-shell ${shortcuts.grid}`} aria-label="Pricing and demos">
        <Link className={shortcuts.card} href={pricingPath} aria-labelledby="website-cost-shortcut">
          <span className={shortcuts.icon}><IndianRupee size={21} aria-hidden="true" /></span>
          <span className={shortcuts.copy}>
            <strong id="website-cost-shortcut">What might a website cost?</strong>
            <span>See starting prices and compare store packages.</span>
          </span>
          <ArrowUpRight className={shortcuts.arrow} size={16} aria-hidden="true" />
        </Link>
        <Link className={`${shortcuts.card} ${shortcuts.demo}`} href="#service-demos" aria-labelledby="sample-demo-shortcut">
          <span className={shortcuts.icon}><Play size={20} aria-hidden="true" /></span>
          <span className={shortcuts.copy}>
            <strong id="sample-demo-shortcut">Try a sample first</strong>
            <span>See how a website, shop, or booking flow works.</span>
          </span>
          <ArrowRight className={shortcuts.arrow} size={16} aria-hidden="true" />
        </Link>
        <Link className={shortcuts.card} href={marketingPricingPath} aria-labelledby="marketing-cost-shortcut">
          <span className={shortcuts.icon}><Megaphone size={21} aria-hidden="true" /></span>
          <span className={shortcuts.copy}>
            <strong id="marketing-cost-shortcut">Plan your marketing budget</strong>
            <span>Compare social media packages, ad management fees, and example ad spend.</span>
          </span>
          <ArrowUpRight className={shortcuts.arrow} size={16} aria-hidden="true" />
        </Link>
      </nav>
      <section className="tools-collection site-shell" id="project-planners" aria-labelledby="planner-heading">
        <h2 className="tools-section-heading" id="planner-heading">Make a plan you can keep</h2>
        <div className="tools-cards">
          {planningTools.map((tool, index) => {
            const Icon = planningIcons[index];
            return (
              <Link href={`/tools/${tool.slug}`} className="tools-card" key={tool.slug}>
                <div className="tools-card-top"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></div>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
                <div className="tools-card-bottom">
                  <span>{tool.time}</span>
                  <span>Open tool <ArrowUpRight size={18} aria-hidden="true" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="tools-collection tools-samples site-shell" id="service-demos" aria-labelledby="example-heading">
        <h2 className="tools-section-heading" id="example-heading">Try before you decide</h2>
        <p className="tools-section-intro">Play with sample businesses to see how a website, shop or booking process could work for you.</p>
        <nav className="demo-directory" aria-label="Individual service demos">
          {serviceDemos.map((demo) => {
            const Icon = serviceDemoIcons[demo.id];
            return (
              <Link href={`/tools/${demo.slug}`} key={demo.id}>
                <Icon size={18} aria-hidden="true" />
                <span>{demo.title}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
        <div className="tools-human">
          <h2>Want to talk through your idea?</h2>
          <Link href="/contact">Talk to AuraKode <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
