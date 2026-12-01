import Link from "next/link";
import {
  ArrowUpRight,
  ScanLine,
  ListChecks,
  FileText,
  ArrowRight,
} from "lucide-react";
import { planningTools } from "@/lib/tools";
import { buildMetadata } from "@/lib/seo";
export const metadata = buildMetadata({
  title: "Free Website Planning Tools | AuraKode",
  description:
    "Plan your website scope, check launch readiness and build a project brief with free interactive tools from AuraKode. No signup needed.",
  path: "/tools",
});
const icons = [ScanLine, ListChecks, FileText];
export default function ToolsPage() {
  return (
    <main className="tools-page" id="main-content">
      <section className="tools-intro">
        <div className="site-shell">
          <span className="tools-kicker">THE AURAKODE WORKBENCH</span>
          <h1>
            A little clarity.
            <br />
            <em>A better next step.</em>
          </h1>
          <div className="tools-intro-bottom">
            <p>
              Useful tools for the decisions before the design.
              <br />
              Explore your options, organise your ideas and move forward.
            </p>
            <span className="tools-access">
              Free to use <i /> No signup
            </span>
          </div>
        </div>
      </section>
      <section className="tools-collection site-shell">
        <div className="tools-section-label">
          <span>YOUR NEXT PROJECT STARTS HERE</span>
          <span>03 TOOLS / MADE FOR REAL DECISIONS</span>
        </div>
        <div className="tools-cards">
          {planningTools.map((tool, index) => {
            const Icon = icons[index];
            return (
              <Link
                href={`/tools/${tool.slug}`}
                className="tools-card"
                key={tool.slug}
              >
                <div className="tools-card-top">
                  <Icon size={29} strokeWidth={1.5} />
                  <span>{tool.number}</span>
                </div>
                <span className="tools-kicker">{tool.category}</span>
                <h2>{tool.name}</h2>
                <p>{tool.description}</p>
                <div className="tools-card-bottom">
                  <span>{tool.time}</span>
                  <span>
                    Open tool <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="tools-human">
          <div>
            <span className="tools-kicker">BETTER WITH A CONVERSATION?</span>
            <h2>Bring the rough idea. We’ll help shape it.</h2>
          </div>
          <Link href="/contact">
            Talk to AuraKode <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
