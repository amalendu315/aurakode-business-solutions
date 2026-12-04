import Link from "next/link";
import { ArrowUpRight, Gauge, Globe2, ShieldCheck, Smartphone } from "lucide-react";

const checks = [
  { title: "Mobile speed", detail: "Load and layout checks", Icon: Gauge },
  { title: "Usability", detail: "Keyboard and phone checks", Icon: Smartphone },
  { title: "Search readiness", detail: "Crawling and indexing setup", Icon: Globe2 },
  { title: "Hosting", detail: "Monitoring and SSL setup", Icon: ShieldCheck },
];

export function DeliveryChecksBar() {
  return (
    <section className="ak-stats-strip" aria-label="Website delivery checks">
      <div className="ak-container ak-stats-grid">
        {checks.map(({ title, detail, Icon }) => (
          <div className="ak-stat-item" key={title}>
            <div className="ak-stat-icon"><Icon size={18} aria-hidden="true" /></div>
            <div><strong>{title}</strong><span>{detail}</span></div>
          </div>
        ))}
        <Link className="ak-stat-cta" href="/contact">
          Request an audit <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
