"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF, whatsappUrl } from "@/lib/whatsapp";
import { projects } from "@/lib/projects";
import { homeQuestions } from "@/lib/home-faqs";
import {
  flagshipServices,
  growthPillars,
  localIndustries,
  processSteps,
  specializedServices,
} from "@/lib/home-data";
import { HeroSiliguriMap3D } from "@/components/homepage/HeroStack3D";
import { GrowthEstimator } from "@/components/homepage/GrowthEstimator";
import { DeliveryChecksBar } from "@/components/homepage/DeliveryChecksBar";
import { TechAndTelemetry } from "@/components/homepage/TechAndTelemetry";

export function AgencyHomeCompact({ pricing }: { pricing: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const projectCategories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ak-site");
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
      !window.IntersectionObserver
    ) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    items.forEach((item) => observer.observe(item));
    root.classList.add("ak-motion-ready");
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ak-site">
      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section className="ak-hero" id="top">
          <div className="ak-hero-shade" />
          <div className="ak-container ak-hero-layout">
            <div className="ak-hero-copy">
              <a className="ak-call-pill" href={BUSINESS_PHONE_HREF}>
                <span className="ak-pulse-dot" aria-hidden="true" />
                CALL · {BUSINESS_PHONE_DISPLAY} · SILIGURI &amp; NORTH BENGAL
              </a>
              <h1>
                Web Design, Systems &amp; SEO <em>in Siliguri.</em>
              </h1>
              <p>
                We help businesses in Siliguri, Darjeeling, Sikkim, and across
                India grow faster with fast Next.js websites, custom software,
                brand identity, and organic SEO built to turn searches into real
                enquiries.
              </p>
              <Link className="ak-phone-finder" href="/tools#project-finder">
                <Image
                  src="/ui-visuals/digital-systems.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 600px) 92vw, 1px"
                />
                <span className="ak-phone-finder-icon"><Compass size={21} aria-hidden="true" /></span>
                <span><strong>Find your starting point</strong><small>Pick a goal. Get a practical next step.</small></span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <div className="ak-hero-actions">
                <Link className="ak-primary" href="/contact">
                  Start a project <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a className="ak-quiet-link" href="#real-work">
                  See our work
                </a>
              </div>
              <div className="ak-hero-proof">
                <span>
                  <Sparkles size={14} aria-hidden="true" /> Next.js &amp; .NET
                  Engineering
                </span>
                <span>
                  <ShieldCheck size={14} aria-hidden="true" /> Organic SEO First
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" /> Siliguri · North
                  Bengal · Global
                </span>
              </div>
            </div>

            <HeroSiliguriMap3D />
          </div>

          <div className="ak-hero-bottom ak-container">
            <span>WEBSITES · BRANDING · CUSTOM SYSTEMS · ORGANIC SEO</span>
            <a href="#real-work" aria-label="Scroll to selected work">
              <ArrowDown size={18} />
            </a>
          </div>
        </section>

        {/* Selected work */}
        <section className="ak-work ak-section" id="real-work">
          <div className="ak-container">
            <div className="ak-section-head" data-reveal>
              <div>
                <span className="ak-eyebrow">SELECTED WORK</span>
                <h2>
                  Live websites <em>we built.</em>
                </h2>
              </div>
              <p>
                Explore live web development and e-commerce builds. ConEquiparts
                and Online Parts were freelance projects at Techno Imagine.
              </p>
            </div>

            {projectCategories.length > 2 && (
              <div
                className="ak-filter-pills"
                role="group"
                aria-label="Filter projects by category"
                data-reveal
              >
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    className={selectedCategory === cat ? "is-active" : ""}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div
              className="ak-project-grid"
              aria-label="Selected web development projects"
            >
              {filteredProjects.map((project) => (
                <article className="ak-project" key={project.name} data-reveal>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.name} web development case study`}
                  >
                    <div className="ak-project-image">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 700px) 83vw, (max-width: 1100px) 45vw, 33vw"
                      />
                      <span>{project.category}</span>
                    </div>
                    <div className="ak-project-body">
                      <div className="ak-project-title">
                        <h3>{project.name}</h3>
                        <ArrowUpRight size={21} aria-hidden="true" />
                      </div>
                      <p>{project.summary}</p>
                      <small>{project.role}</small>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <p className="ak-swipe-hint">Swipe to explore the projects</p>
            <div className="ak-index-link">
              <Link className="ak-primary" href="/projects">
                View all projects
              </Link>
            </div>
          </div>
        </section>

        {/* 2. CORE SOLUTIONS (3 VISUAL FLAGSHIP CARDS + 3 SPECIALIZED LINKS) */}
        <section className="ak-services ak-section" id="services">
          <div className="ak-container">
            <div className="ak-section-head ak-center-head" data-reveal>
              <span className="ak-eyebrow">OUR CORE SOLUTIONS</span>
              <h2>
                Powerful digital systems to <em>build, rank &amp; scale.</em>
              </h2>
              <p>
                Start with one focused deliverable or connect your website,
                brand identity, software, and SEO under one engineering team.
              </p>
            </div>

            <div className="ak-flagship-grid">
              {flagshipServices.map((service) => (
                <article
                  className="ak-flagship-card"
                  key={service.title}
                  data-reveal
                >
                  <div
                    className={`ak-mini-ui ak-mini-${service.previewType}`}
                    aria-hidden="true"
                  >
                    {service.previewType === "speed" && (
                      <div className="ak-mini-speed-box">
                        <div className="ak-score-ring">99</div>
                        <div>
                          <strong>Core Web Vitals</strong>
                          <span>Mobile performance testing</span>
                        </div>
                      </div>
                    )}
                    {service.previewType === "code" && (
                      <div className="ak-mini-code-box">
                        <code>{`POST /api/v1/orders → 200 OK`}</code>
                        <code>{`sync: catalog · billing · crm`}</code>
                        <code>{`status: encrypted · role-based`}</code>
                      </div>
                    )}
                    {service.previewType === "seo" && (
                      <div className="ak-mini-seo-box">
                        <div className="ak-serp-row">
                          <span>#1</span>
                          <strong>Siliguri Local Pack</strong>
                        </div>
                        <div className="ak-serp-bars">
                          <i style={{ height: "42%" }} />
                          <i style={{ height: "58%" }} />
                          <i style={{ height: "74%" }} />
                          <i style={{ height: "96%" }} />
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="ak-card-eyebrow">{service.eyebrow}</span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul className="ak-card-bullets">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check size={15} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link className="ak-service-link" href={service.href}>
                    {service.cta} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="ak-subservice-grid" data-reveal>
              {specializedServices.map((item) => (
                <Link
                  className="ak-subservice-card"
                  href={item.href}
                  key={item.href}
                >
                  <span>{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="ak-service-link">
                    {item.cta} <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="ak-index-link">
              <Link className="ak-primary" href="/services">
                View all services
              </Link>
            </div>
          </div>
        </section>

        {pricing}

        {/* 3. DARK TRUST METRICS BAR */}
        <DeliveryChecksBar />

        {/* 4. WHY GROWTH + SILIGURI INDUSTRY BLUEPRINTS */}
        <section className="ak-growth ak-section" id="growth">
          <div className="ak-container">
            <div className="ak-section-head ak-center-head" data-reveal>
              <span className="ak-eyebrow">LOCAL GROWTH ARCHITECTURE</span>
              <h2>
                How your business grows faster{" "}
                <em>in Siliguri &amp; beyond.</em>
              </h2>
              <p>
                Generic templates rarely rank or convert. We combine local buyer
                intent with fast custom engineering.
              </p>
            </div>

            <div className="ak-pillar-grid">
              {growthPillars.map((pillar) => (
                <div className="ak-pillar-card" key={pillar.title} data-reveal>
                  <span>{pillar.tag}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.summary}</p>
                </div>
              ))}
            </div>

            <div className="ak-industry-panel" data-reveal>
              <div className="ak-industry-head">
                <div>
                  <span className="ak-eyebrow ak-eyebrow-light">
                    SILIGURI &amp; NORTH BENGAL VERTICALS
                  </span>
                  <h3>Industry Business Models We Build For</h3>
                </div>
                <Link className="ak-quiet-link" href="/locations">
                  Explore service areas
                </Link>
              </div>
              <div className="ak-industry-grid">
                {localIndustries.map((item) => (
                  <div className="ak-industry-card" key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE ORGANIC GROWTH CHART */}
        <section className="ak-estimator ak-section" id="estimator">
          <div className="ak-container">
            <div className="ak-section-head ak-center-head" data-reveal>
              <span className="ak-eyebrow">INTERACTIVE PLANNER</span>
              <h2>
                Organic Business Growth <em>Estimator.</em>
              </h2>
              <p>
                Adjust your business model and traffic target to explore an
                illustrative scenario for enquiries and pipeline value.
              </p>
            </div>
            <GrowthEstimator />
          </div>
        </section>

        {/* 6. HOW WE WORK (FULL-WIDTH — PACKAGES SECTION OMITTED) */}
        <section className="ak-finish ak-section" id="process">
          <div className="ak-container ak-process-layout">
            <div className="ak-process-intro" data-reveal>
              <span className="ak-eyebrow ak-eyebrow-light">HOW WE WORK</span>
              <h2>
                Clean code. <em>Transparent milestones.</em>
              </h2>
              <p>
                No cookie-cutter monthly bundles. Every website, software
                platform, and SEO roadmap is scoped around your exact goals,
                timeline, and growth stage.
              </p>
              <div className="ak-hero-actions">
                <a
                  className="ak-primary"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" /> Discuss Your
                  Scope
                </a>
                <Link className="ak-quiet-link" href="/tools">
                  Try free planning tools
                </Link>
              </div>
            </div>

            <ol className="ak-step-list" data-reveal>
              {processSteps.map((item) => (
                <li className="ak-step-card" key={item.step}>
                  <span className="ak-step-num">{item.step}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. TECH STACK STRIP */}
        {/* 9. CLOUD, VPS & ENGINEERING INFRASTRUCTURE SPOTLIGHT */}
        <TechAndTelemetry />

        {/* 10. FAQS + CONVERSION CONTACT CARD */}
        <section className="ak-faq ak-section" id="questions">
          <div className="ak-container ak-faq-layout">
            <div data-reveal>
              <span className="ak-eyebrow">GOOD TO KNOW</span>
              <h2>Website &amp; SEO FAQs.</h2>
            </div>
            <div className="ak-faq-list" data-reveal>
              {homeQuestions.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="ak-container">
            <div
              className="ak-contact ak-contact-dark"
              id="contact"
              data-reveal
            >
              <div>
                <span className="ak-eyebrow ak-eyebrow-light">
                  START A CONVERSATION
                </span>
                <h2>Need a website, system, or SEO?</h2>
                <p>
                  A rough brief is enough. Tell us what you want to build or
                  rank and we’ll map a clear first step.
                </p>
              </div>
              <div className="ak-contact-actions">
                <a
                  className="ak-primary"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={19} aria-hidden="true" /> Chat on
                  WhatsApp
                </a>
                <a href="mailto:admin@aurakode.in">admin@aurakode.in</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
