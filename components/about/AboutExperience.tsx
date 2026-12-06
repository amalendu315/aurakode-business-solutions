"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { digitalMarketingPath, socialMediaPath } from "@/lib/marketing-services";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BUSINESS_PHONE_HREF, whatsappUrl } from "@/lib/whatsapp";
import {
  cultureValues,
  founderTabs,
  openRoles,
  studioAmenities,
  studioTourItems,
  teamMembers,
  type TeamCategory,
  type TeamMember,
} from "@/lib/teams";

const CATEGORY_TABS: { id: "all" | TeamCategory; label: string }[] = [
  { id: "all", label: "All Specialists" },
  { id: "engineering", label: "Engineering & Systems" },
  { id: "design", label: "Design & Strategy" },
  { id: "growth", label: "Growth & SEO" },
  { id: "delivery", label: "Client Delivery" },
];

const TOUR_ICONS = [Code2, Palette, Search, Layers, Server];

export function AboutExperience() {
  const [leadMember, ...coreMembers] = teamMembers;

  // Interactive states
  const [founderTab, setFounderTab] = useState(founderTabs[0].id);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | TeamCategory
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);
  const profileDialog = useRef<HTMLDialogElement>(null);
  const [tourId, setTourId] = useState(studioTourItems[0].id);

  useEffect(() => {
    const dialog = profileDialog.current;
    if (activeMember && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [activeMember]);

  // Dynamic category counts for the 6 core specialists
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: coreMembers.length };
    coreMembers.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    return counts;
  }, [coreMembers]);

  // Filtered specialist list
  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return coreMembers.filter((member) => {
      const matchesCat =
        selectedCategory === "all" || member.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        member.name,
        member.role,
        member.department,
        member.specialty,
        ...member.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [coreMembers, selectedCategory, searchQuery]);

  const currentFounderTab =
    founderTabs.find((t) => t.id === founderTab) ?? founderTabs[0];
  const currentTour =
    studioTourItems.find((t) => t.id === tourId) ?? studioTourItems[0];

  return (
    <main className="ak-about" id="main-content">
      {/* 1. HERO + QUICK JUMP BAR + KEY NUMBERS */}
      <section className="ab-hero">
        <div className="site-shell ab-hero-inner">
          <nav className="ab-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>About &amp; Team</span>
          </nav>

          <div className="ab-hero-copy">
            <span className="ab-pill">
              <span className="ab-pulse" aria-hidden="true" />
              SILIGURI WEB, SOFTWARE &amp; DIGITAL MARKETING STUDIO · NORTH BENGAL
            </span>
            <h1>
              Focused Leadership, Dedicated Builders &amp;{" "}
              <em>Clean Engineering.</em>
            </h1>
            <p>
              Meet the 7-specialist crew behind AuraKode Business Solutions. We
              combine Next.js &amp; .NET software engineering, brand identity,
              and digital marketing under one roof in Siliguri.
            </p>
          </div>

          {/* Quick Interactive Jump Bar */}
          <nav className="ab-jump-bar" aria-label="On this page">
            <a href="#founder-spotlight">
              <Award size={14} aria-hidden="true" />
              <span>Founder Spotlight</span>
            </a>
            <a href="#team">
              <Users size={14} aria-hidden="true" />
              <span>Specialist Team</span>
            </a>
            <a href="#studio-tour">
              <Building2 size={14} aria-hidden="true" />
              <span>Studio &amp; Workflow</span>
            </a>
            <a href="#culture">
              <HeartHandshake size={14} aria-hidden="true" />
              <span>Culture &amp; Values</span>
            </a>
            <a href="#careers">
              <Briefcase size={14} aria-hidden="true" />
              <span>Collaborate / Careers</span>
            </a>
          </nav>

          {/* 4 Key Glass Metric Tiles */}
          <div className="ab-kpi-grid">
            <div className="ab-kpi-card">
              <div className="ab-kpi-icon">
                <Users size={19} aria-hidden="true" />
              </div>
              <strong>07</strong>
              <span>Core Siliguri Specialists</span>
            </div>
            <div className="ab-kpi-card">
              <div className="ab-kpi-icon">
                <Code2 size={19} aria-hidden="true" />
              </div>
              <strong>100%</strong>
              <span>Custom Coded Builds</span>
            </div>
            <div className="ab-kpi-card">
              <div className="ab-kpi-icon">
                <Rocket size={19} aria-hidden="true" />
              </div>
              <strong>&lt; 1.1s</strong>
              <span>Mobile LCP Target</span>
            </div>
            <div className="ab-kpi-card">
              <div className="ab-kpi-icon">
                <ShieldCheck size={19} aria-hidden="true" />
              </div>
              <strong>Direct</strong>
              <span>Engineer-Led Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER SPOTLIGHT (DARK GLASS SHOWCASE) */}
      {leadMember && (
        <section className="ab-section ab-section-light" id="founder-spotlight">
          <div className="site-shell">
            <div className="ab-head-row">
              <div>
                <span className="ab-eyebrow">EXECUTIVE LEADERSHIP</span>
                <h2>
                  Meet Our <em>Founder &amp; Lead Architect.</em>
                </h2>
              </div>
              <p>
                Leading AuraKode’s mission to bring high-speed software
                engineering and compounding organic growth to businesses across
                Siliguri, North Bengal, and India.
              </p>
            </div>

            <div className="ab-founder-shell">
              <div className="ab-founder-grid">
                {/* Left Portrait / Monogram Frame */}
                <div className="ab-founder-visual-col">
                  <div className="ab-founder-frame">
                    <div className="ab-founder-media">
                      {leadMember.photo ? (
                        <Image
                          src={leadMember.photo}
                          alt={`${leadMember.name} — ${leadMember.role} at AuraKode`}
                          fill
                          sizes="(max-width: 900px) 100vw, 380px"
                          priority
                        />
                      ) : (
                        <div className="ab-monogram-stage" aria-hidden="true">
                          <span className="ab-mono-ring" />
                          <span className="ab-mono-letters">
                            {leadMember.initials}
                          </span>
                          <span className="ab-mono-sub">
                            NEXT.JS · .NET · SEO
                          </span>
                        </div>
                      )}

                      <span className="ab-founder-top-badge">
                        <Award size={12} aria-hidden="true" />
                        Founder &amp; Architect
                      </span>

                      <div className="ab-founder-caption">
                        <div>
                          <strong>{leadMember.name}</strong>
                          <span>{leadMember.role}</span>
                        </div>
                        <em>
                          <i aria-hidden="true" /> Siliguri HQ
                        </em>
                      </div>
                    </div>
                  </div>

                  {/* Direct Contact Row */}
                  <div className="ab-founder-socials">
                    <a
                      href="mailto:admin@aurakode.in"
                      aria-label="Email Amalendu Pandey"
                    >
                      <Mail size={16} aria-hidden="true" />
                    </a>
                    <a href={BUSINESS_PHONE_HREF} aria-label="Call AuraKode">
                      <Phone size={16} aria-hidden="true" />
                    </a>
                    <a
                      className="ab-wa-direct"
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Direct WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Right Narrative + Interactive Tabs */}
                <div className="ab-founder-copy-col">
                  <span className="ab-quote-label">
                    <Compass size={14} aria-hidden="true" /> LEADERSHIP &amp;
                    VISION
                  </span>
                  <h3>
                    “Our mission is to bring clean engineering speed and organic
                    search growth to every ambitious business in North Bengal.”
                  </h3>

                  <div
                    className="ab-founder-tabs"
                    role="tablist"
                    aria-label="Founder perspective"
                  >
                    {founderTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={founderTab === tab.id}
                        className={founderTab === tab.id ? "is-active" : ""}
                        onClick={() => setFounderTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="ab-founder-pane">
                    {currentFounderTab.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                    <div className="ab-founder-kpis">
                      {currentFounderTab.kpis.map((kpi) => (
                        <div key={kpi.label}>
                          <strong>{kpi.value}</strong>
                          <span>{kpi.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="ab-founder-footer">
                    <div>
                      <strong>Schedule a Direct Strategy Sync</strong>
                      <span>
                        1-on-1 architecture, website, or SEO roadmap call
                      </span>
                    </div>
                    <Link className="ab-primary-btn" href="/contact">
                      Request Strategy Call{" "}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. SPECIALIST TEAM EXPLORER (FILTER + LIVE SEARCH + BIO MODAL) */}
      <section className="ab-section ab-section-tint" id="team">
        <div className="site-shell">
          <div className="ab-center-head">
            <span className="ab-eyebrow">THE CORE CREW · 06 SPECIALISTS</span>
            <h2>
              Meet Our Builders, Designers &amp; <em>SEO Specialists.</em>
            </h2>
            <p>
              A lean, multidisciplinary team working together across
              engineering, brand design, organic search, and client delivery—no
              handoffs to anonymous agencies.
            </p>
          </div>

          {/* Filter & Live Search Toolbar */}
          <div className="ab-toolbar">
            <div
              className="ab-filter-row"
              role="tablist"
              aria-label="Filter specialists by department"
            >
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === tab.id}
                  className={selectedCategory === tab.id ? "is-active" : ""}
                  onClick={() => setSelectedCategory(tab.id)}
                >
                  <span>{tab.label}</span>
                  <em>{categoryCounts[tab.id] ?? 0}</em>
                </button>
              ))}
            </div>

            <div className="ab-search-box">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, skill..."
                aria-label="Search team members by name, role, or skill"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* 3x2 Specialist Grid */}
          {filteredMembers.length > 0 ? (
            <div className="ab-team-grid">
              {filteredMembers.map((member) => (
                <article className="ab-team-card" key={member.id}>
                  <div className="ab-card-visual">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.role} at AuraKode`}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="ab-card-monogram" aria-hidden="true">
                        <span className="ab-card-idx">{member.index}</span>
                        <span
                          className="ab-card-initials"
                          style={{ borderColor: `${member.accent}66` }}
                        >
                          {member.initials}
                        </span>
                      </div>
                    )}
                    <span className="ab-card-dept">{member.experience}</span>
                  </div>

                  <div className="ab-card-body">
                    <span className="ab-card-cat">{member.department}</span>
                    <h3>{member.name}</h3>
                    <p className="ab-card-role">{member.role}</p>
                    <p className="ab-card-bio">{member.specialty}</p>

                    <div className="ab-card-tags">
                      {member.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="ab-profile-btn"
                      aria-haspopup="dialog"
                      aria-controls="ab-profile-dialog"
                      onClick={(event) => {
                        event.currentTarget.focus();
                        setActiveMember(member);
                      }}
                    >
                      <span>View Full Profile</span>
                      <ChevronRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ab-empty-state">
              <h3>No specialists match “{searchQuery}”</h3>
              <p>
                Try searching for Next.js, UI/UX, Local SEO, APIs, or reset the
                department filter.
              </p>
              <button
                type="button"
                className="ab-primary-btn"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. INTERACTIVE STUDIO & ENGINEERING WORKFLOW TOUR */}
      <section className="ab-section ab-section-light" id="studio-tour">
        <div className="site-shell">
          <div className="ab-head-row">
            <div>
              <span className="ab-eyebrow">INSIDE AURAKODE STUDIO</span>
              <h2>
                Explore Our <em>Siliguri Engineering Workflow.</em>
              </h2>
            </div>
            <div className="ab-status-pill">
              <span className="ab-pulse" aria-hidden="true" />
              <span>Siliguri Studio · Accepting Projects</span>
            </div>
          </div>

          <div className="ab-tour-grid">
            {/* Left 5 Interactive Tabs */}
            <div
              className="ab-tour-tabs"
              role="tablist"
              aria-label="AuraKode studio capabilities"
            >
              {studioTourItems.map((item, idx) => {
                const Icon = TOUR_ICONS[idx % TOUR_ICONS.length];
                const isActive = item.id === tourId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ab-tour-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setTourId(item.id)}
                  >
                    <div className="ab-tour-icon">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <strong>{item.tabTitle}</strong>
                      <span>{item.tabSub}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Glass Stage */}
            <div className="ab-tour-stage">
              <div className="ab-tour-visual">
                {currentTour.image ? (
                  <Image
                    src={currentTour.image.src}
                    alt={currentTour.image.alt}
                    fill
                    sizes="(max-width: 1000px) 100vw, 60vw"
                  />
                ) : (
                  <div className="ab-tour-mesh-bg" aria-hidden="true">
                    <Cpu size={44} />
                    <span>AURAKODE · {currentTour.badge}</span>
                  </div>
                )}
                <div className="ab-tour-shade" aria-hidden="true" />
                <span className="ab-tour-badge">{currentTour.badge}</span>
              </div>

              <div className="ab-tour-details">
                <div className="ab-tour-details-head">
                  <div>
                    <h3>{currentTour.title}</h3>
                    <span>{currentTour.subtitle}</span>
                  </div>
                  <Link className="ab-primary-btn" href="/contact">
                    Start a Project{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>

                <p>{currentTour.description}</p>

                <ul className="ab-tour-bullets">
                  {currentTour.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="ab-tour-specs">
                  {currentTour.specs.map((spec) => (
                    <div key={spec.label}>
                      <span>{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section
            className="ab-amenities-wrap"
            aria-labelledby="ab-standards-title"
          >
            <h3 className="ab-amenities-title" id="ab-standards-title">
              Studio Standards Engineered for Long-Term Growth
            </h3>
            <ul className="ab-amenities-grid" role="list">
              {studioAmenities.map((item) => (
                <li className="ab-amenity-card" key={item.label}>
                  <Sparkles size={16} aria-hidden="true" />
                  <strong>{item.label}</strong>
                  <span>{item.sub}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      {/* 5. WORK CULTURE & CORE VALUES (DARK GLASS SECTION) */}
      <section className="ab-section ab-culture-section" id="culture">
        <div className="site-shell">
          <div className="ab-center-head ab-center-dark">
            <span className="ab-eyebrow ab-eyebrow-light">OUR CULTURE DNA</span>
            <h2>
              How We Engineer, Design &amp; <em>Win Together.</em>
            </h2>
            <p>
              Clean technical standards paired with practical focus on real
              client enquiries and measurable ROI.
            </p>
          </div>

          <div className="ab-values-grid">
            {cultureValues.map((val) => (
              <article className="ab-value-card" key={val.title}>
                <span className="ab-value-num">{val.index}</span>
                <h3>{val.title}</h3>
                <p>{val.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORE CAPABILITIES & LIVE PROJECTS (PRESERVING SEO INTERNAL LINKS) */}
      <section className="ab-section ab-section-tint">
        <div className="site-shell ab-links-stack">
          <div>
            <div className="ab-head-row">
              <div>
                <span className="ab-eyebrow">WHAT WE DO</span>
                <h2>
                  Core services in <em>Siliguri &amp; India.</em>
                </h2>
              </div>
              <Link className="ab-quiet-dark" href="/services">
                View all services <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="ab-three-grid">
              <article className="ab-glass-link-card">
                <h3>Websites &amp; Business Systems</h3>
                <p>
                  High-speed Next.js websites, B2B product catalogs, e-commerce
                  storefronts, and custom internal dashboards built to convert.
                </p>
                <Link href="/services/website-design-siliguri">
                  Website design in Siliguri{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="ab-glass-link-card">
                <h3>Brand Identity &amp; Design</h3>
                <p>
                  Distinctive logos, typography, visual guidelines, and
                  marketing assets that give your business consistent
                  recognition.
                </p>
                <Link href="/services/branding-siliguri">
                  Branding agency in Siliguri{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="ab-glass-link-card">
                <h3>Digital Marketing</h3>
                <p>
                  Local SEO, Google Business Profile, Instagram and Facebook
                  content, and Meta or Google Ads management.
                </p>
                <Link href={digitalMarketingPath}>
                  Digital marketing in Siliguri{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link href={socialMediaPath}>
                  Social media marketing{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>

          <div>
            <div className="ab-head-row">
              <div>
                <span className="ab-eyebrow">SELECTED EXPERIENCE</span>
                <h2>
                  Live websites &amp; <em>e-commerce builds.</em>
                </h2>
              </div>
              <Link className="ab-quiet-dark" href="/projects">
                See all projects <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="ab-three-grid">
              <article className="ab-glass-link-card">
                <h3>ConEquiparts</h3>
                <p>
                  A public heavy-equipment parts catalog and B2B enquiry
                  experience. Worked on as a freelancer at Techno Imagine.
                </p>
                <Link href="/projects/conequiparts">
                  Explore ConEquiparts case study{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="ab-glass-link-card">
                <h3>Online Parts</h3>
                <p>
                  Fast spare-parts discovery platform with a direct buyer
                  enquiry path. Worked on as a freelancer at Techno Imagine.
                </p>
                <Link href="/projects/online-parts">
                  Explore Online Parts case study{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="ab-glass-link-card">
                <h3>Shift.Store</h3>
                <p>
                  A home and lifestyle e-commerce storefront with product
                  search, cart, and order tracking.
                </p>
                <Link href="/projects/shift-store">
                  Explore Shift.Store case study{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CAREERS / COLLABORATE + SERVICE AREAS CTA */}
      <section className="ab-section ab-section-light" id="careers">
        <div className="site-shell">
          <div className="ab-career-banner">
            <div className="ab-career-copy">
              <span className="ab-eyebrow ab-eyebrow-light">
                COLLABORATE &amp; CAREERS · SILIGURI
              </span>
              <h2>Want to Build Fast Digital Products in North Bengal?</h2>
              <p>
                We’re always open to sharp Next.js developers, UI/UX designers,
                and SEO minds in Siliguri or remote—plus businesses ready to
                launch their next website or custom system.
              </p>
            </div>
            <div className="ab-career-actions">
              <a
                className="ab-primary-btn"
                href="mailto:admin@aurakode.in?subject=Collaborate%20or%20Career%20Inquiry%20-%20AuraKode"
              >
                <Mail size={16} aria-hidden="true" /> Send Portfolio / CV
              </a>
              <a
                className="ab-outline-btn"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="ab-three-grid ab-roles-grid">
            {openRoles.map((role) => (
              <article className="ab-role-card" key={role.title}>
                <div className="ab-role-meta">
                  <span>{role.dept}</span>
                  <em>{role.type}</em>
                </div>
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
                <a
                  href={`mailto:admin@aurakode.in?subject=${encodeURIComponent(
                    `Application: ${role.title}`,
                  )}`}
                >
                  Apply for this role{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="ab-service-areas-strip">
            <div>
              <MapPin size={18} aria-hidden="true" />
              <p>
                <strong>Based in Siliguri, West Bengal</strong> — serving
                Darjeeling, Kalimpong, Jalpaiguri, Gangtok, Kolkata, pan-India,
                and international clients.
              </p>
            </div>
            <Link className="ab-primary-btn" href="/contact">
              Contact AuraKode <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="udyam-registration"
        className="ab-section-light ab-registration"
        aria-labelledby="udyam-registration-heading"
      >
        <div className="site-shell">
          <div className="ab-service-areas-strip">
            <div>
              <ShieldCheck size={22} aria-hidden="true" />
              <div>
                <h2 id="udyam-registration-heading">Udyam-Registered MSME</h2>
                <p>AuraKode Business Solutions · UDYAM-WB-06-0077082</p>
              </div>
            </div>
            <div className="ab-registration-links">
              <a
                href="/certificates/Udyam%20Registration%20Certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate (PDF) <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://udyamregistration.gov.in/Udyam_Verify.aspx"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify on Udyam <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <dialog
        className="ab-modal"
        id="ab-profile-dialog"
        ref={profileDialog}
        aria-labelledby="ab-modal-name"
        onClose={() => setActiveMember(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        {activeMember && (
          <div
            className="ab-modal-card"
            style={{ "--profile-accent": activeMember.accent } as CSSProperties}
          >
            <header className="ab-modal-head">
              <button
                type="button"
                className="ab-modal-close"
                onClick={() => profileDialog.current?.close()}
                aria-label="Close profile modal"
              >
                <X size={21} aria-hidden="true" />
              </button>
              <div className="ab-modal-avatar" aria-hidden="true">
                {activeMember.photo ? (
                  <Image
                    src={activeMember.photo}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 64px, 96px"
                  />
                ) : (
                  <span>{activeMember.initials}</span>
                )}
              </div>
              <div>
                <span className="ab-modal-department">
                  {activeMember.department}
                </span>
                <h2 id="ab-modal-name">{activeMember.name}</h2>
                <p>{activeMember.role}</p>
              </div>
            </header>

            <div className="ab-modal-body">
              <div className="ab-modal-bio">
                <h3>About</h3>
                <p>{activeMember.fullBio}</p>
                <ul className="ab-modal-tags" aria-label="Skills" role="list">
                  {activeMember.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="ab-modal-focus">
                <h3>Key focus areas</h3>
                <ul role="list">
                  {activeMember.highlights.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ab-modal-actions">
              <Link
                className="ab-primary-btn"
                href="/contact"
                onClick={() => profileDialog.current?.close()}
              >
                Work with our team
              </Link>
              <a
                className="ab-modal-whatsapp"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Message on WhatsApp
              </a>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
