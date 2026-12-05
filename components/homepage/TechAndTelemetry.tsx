"use client";

import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/lib/whatsapp";
import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";

type EngineMode = "vitals" | "seo" | "vps";

const TECH_LOGOS = [
  {
    name: "Next.js",
    role: "SSR / App Router",
    accent: "#0b2135",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M8.5 16V8.5L16.5 18.5M15.5 8.5V13.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "React",
    role: "Interactive UI",
    accent: "#0ea5e9",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#0ea5e9" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0ea5e9"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#0ea5e9"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#0ea5e9"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    role: "Type-Safe Core",
    accent: "#2563eb",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#2563eb" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#fff"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    name: ".NET Core",
    role: "Enterprise APIs",
    accent: "#6d28d9",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#6d28d9" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#fff"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          .NET
        </text>
      </svg>
    ),
  },
  {
    name: "Node.js",
    role: "Backend Runtime",
    accent: "#16a34a",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <polygon
          points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3"
          stroke="#16a34a"
          strokeWidth="1.8"
          fill="#16a34a18"
        />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fill="#16a34a"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    role: "Relational SQL",
    accent: "#2563eb",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <ellipse
          cx="12"
          cy="6.5"
          rx="7.5"
          ry="3"
          stroke="#2563eb"
          strokeWidth="1.7"
        />
        <path
          d="M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5"
          stroke="#2563eb"
          strokeWidth="1.7"
        />
        <path
          d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    role: "NoSQL Catalog",
    accent: "#15803d",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <path
          d="M12 3C15.5 7 16.8 11 15.8 15.5C15.2 18 13.5 19.6 12 20.5C10.5 19.6 8.8 18 8.2 15.5C7.2 11 8.5 7 12 3Z"
          fill="#15803d22"
          stroke="#15803d"
          strokeWidth="1.7"
        />
        <path
          d="M12 7V21"
          stroke="#15803d"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Prisma",
    role: "Schema & ORM",
    accent: "#0f766e",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <path
          d="M11.6 3.2L4.8 16.5L10.3 20.8L19.2 17.6L11.6 3.2Z"
          stroke="#0f766e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M11.6 3.2L10.3 20.8" stroke="#0f766e" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Docker",
    role: "Containers",
    accent: "#0284c7",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <rect x="6" y="10" width="3.2" height="2.8" fill="#0284c7" />
        <rect x="10" y="10" width="3.2" height="2.8" fill="#0284c7" />
        <rect x="14" y="10" width="3.2" height="2.8" fill="#0284c7" />
        <rect x="10" y="6.5" width="3.2" height="2.8" fill="#0284c7" />
        <path
          d="M3.5 14H20.2C19.6 17.6 16.5 19.5 11.8 19.5C6.8 19.5 4 17.4 3.5 14Z"
          stroke="#0284c7"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    name: "Ubuntu VPS",
    role: "Linux Hosting",
    accent: "#ea580c",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <circle cx="12" cy="12" r="7" stroke="#ea580c" strokeWidth="1.8" />
        <circle cx="12" cy="5" r="2" fill="#ea580c" />
        <circle cx="6" cy="15.5" r="2" fill="#ea580c" />
        <circle cx="18" cy="15.5" r="2" fill="#ea580c" />
      </svg>
    ),
  },
  {
    name: "Nginx + SSL",
    role: "Edge Proxy",
    accent: "#059669",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <polygon
          points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
          stroke="#059669"
          strokeWidth="1.8"
        />
        <path
          d="M9 15.5V8.5L15 15.5V8.5"
          stroke="#059669"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Google SEO",
    role: "Schema & GSC",
    accent: "#0891b2",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke="#0891b2" strokeWidth="1.8" />
        <path
          d="M16 16L20.5 20.5"
          stroke="#0891b2"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8.5 12.5L10.3 10.7L11.7 12L14 9.5"
          stroke="#0891b2"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const ENGINE_VIEWS = {
  vitals: {
    tab: "Core Web Vitals",
    checks: [
      { key: "Loading", val: "Largest Contentful Paint" },
      { key: "Visual stability", val: "Cumulative Layout Shift" },
      { key: "Responsiveness", val: "Interaction to Next Paint" },
    ],
    tasks: [
      "Test representative pages on a mobile profile.",
      "Review the impact of images, fonts, and scripts.",
      "Record results alongside the test conditions.",
    ],
  },
  seo: {
    tab: "Technical SEO",
    checks: [
      { key: "Page discovery", val: "Sitemap and crawl access" },
      { key: "Preferred URLs", val: "Canonical tags" },
      { key: "Page information", val: "Structured data" },
    ],
    tasks: [
      "Check the URLs in the sitemap.",
      "Review indexing directives and redirects.",
      "Validate structured data where it applies.",
    ],
  },
  vps: {
    tab: "Hosting & Security",
    checks: [
      { key: "Transport security", val: "HTTPS configuration" },
      { key: "Service availability", val: "Uptime monitoring" },
      { key: "Deployment", val: "Post-release checks" },
    ],
    tasks: [
      "Check certificate configuration and renewal.",
      "Configure monitoring for the agreed hosting plan.",
      "Test key pages and forms after deployment.",
    ],
  },
} satisfies Record<
  EngineMode,
  { tab: string; checks: { key: string; val: string }[]; tasks: string[] }
>;

const INFRA_HIGHLIGHTS = [
  {
    icon: Zap,
    tone: "#0284c7",
    title: "Built for 4G/5G Indian Mobile",
    detail:
      "We use server rendering and compressed assets and test pages on a mobile profile.",
  },
  {
    icon: ShieldCheck,
    tone: "#059669",
    title: "Full Codebase Ownership",
    detail:
      "Clean Git repositories with zero agency lock-in or bloated paid page-builders.",
  },
  {
    icon: Lock,
    tone: "#7c3aed",
    title: "Hardened VPS & Auto-SSL",
    detail:
      "Ubuntu, PM2, Nginx reverse proxy, and automated Certbot TLS configured properly.",
  },
  {
    icon: Activity,
    tone: "#0891b2",
    title: "Direct Engineer Accountability",
    detail:
      "Work straight with the developers who architect your frontend, APIs, and SEO.",
  },
];

export function TechAndTelemetry() {
  const [mode, setMode] = useState<EngineMode>("vitals");
  const current = ENGINE_VIEWS[mode];

  return (
    <>
      {/* TECHNOLOGIES WE USE (WITH BRAND LOGOS) */}
      <section className="ak-tech-section" aria-label="Technologies we use">
        <div className="ak-container">
          <div className="ak-tech-head" data-reveal>
            <span className="ak-eyebrow">TECHNOLOGIES WE USE</span>
            <p>
              Modern, open-source production tools—no fragile drag-and-drop
              builders or locked agency plugins.
            </p>
          </div>

          <div className="ak-logo-grid" data-reveal>
            {TECH_LOGOS.map((tech) => (
              <div className="ak-logo-tile" key={tech.name}>
                <div
                  className="ak-logo-icon"
                  style={{ color: tech.accent }}
                  aria-hidden="true"
                >
                  {tech.svg}
                </div>
                <strong>{tech.name}</strong>
                <span>{tech.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio and launch checklist */}
      <section className="ak-infra ak-section" id="infrastructure">
        <div className="ak-container ak-infra-bento">
          {/* ROW 1: 5-COL STUDIO INTRO + 7-COL WIDE ENGINE CONSOLE */}
          <div className="ak-infra-top">
            <div className="ak-infra-copy" data-reveal>
              <span className="ak-eyebrow">ENGINEERING STANDARD</span>
              <h2>
                Production Code &amp; Studio <em>in Siliguri.</em>
              </h2>
              <p>
                We review page speed, technical SEO, and hosting before launch. Performance varies by page, device, connection, and hosting, so we report results for each project with the test conditions.
              </p>

              <div className="ak-studio-meta">
                <div className="ak-studio-loc">
                  <MapPin size={17} aria-hidden="true" />
                  <div>
                    <strong>AuraKode Business Solutions</strong>
                    <span>
                      Siliguri, West Bengal · Serving North Bengal &amp; India
                    </span>
                  </div>
                </div>
                <div className="ak-studio-links">
                  <a href={BUSINESS_PHONE_HREF}>
                    <Phone size={15} aria-hidden="true" />
                    <span>{BUSINESS_PHONE_DISPLAY}</span>
                  </a>
                  <a href="mailto:admin@aurakode.in">
                    <Mail size={15} aria-hidden="true" />
                    <span>admin@aurakode.in</span>
                  </a>
                </div>
              </div>

              <Link className="ak-primary" href="/contact">
                Schedule Studio Consultation{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>

            {/* WIDE GLASS CONSOLE */}
            <div
              className="ak-engine-console"
              role="region"
              aria-label="AuraKode launch checklist"
              data-reveal
            >
              <div className="ak-engine-top">
                <div className="ak-engine-title">
                  <span className="ak-engine-dot" aria-hidden="true" />
                  <div>
                    <strong>Launch checklist</strong>
                    <span>What we review before launch</span>
                  </div>
                </div>

                <div
                  className="ak-engine-tabs"
                  role="group"
                  aria-label="Launch checklist categories"
                >
                  {(Object.keys(ENGINE_VIEWS) as EngineMode[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={mode === key}
                      className={mode === key ? "is-active" : ""}
                      onClick={() => setMode(key)}
                    >
                      {ENGINE_VIEWS[key].tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ak-engine-body">
                <div className="ak-engine-left">
                  <div className="ak-engine-checks">
                    {current.checks.map((item) => (
                      <div key={item.key}>
                        <span>{item.key}</span>
                        <strong>{item.val}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ak-engine-terminal">
                  <div className="ak-term-head">
                    <Terminal size={13} aria-hidden="true" />
                    <span>Review steps</span>
                  </div>
                  <ul>
                    {current.tasks.map((line) => (
                      <li key={line}>
                        <CheckCircle2 size={13} aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2: FULL-WIDTH 4-COLUMN ENGINEERING HIGHLIGHTS */}
          <div className="ak-infra-cards" data-reveal>
            {INFRA_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="ak-infra-mini" key={item.title}>
                  <div
                    className="ak-infra-badge"
                    style={{
                      color: item.tone,
                      background: `${item.tone}18`,
                      borderColor: `${item.tone}38`,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
