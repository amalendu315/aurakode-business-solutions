import Image from "next/image";
import Link from "next/link";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { teamMembers } from "@/lib/teams";

export const metadata = buildMetadata({
  title: "About Our Web Design, Branding & SEO Team in Siliguri",
  description:
    "Meet AuraKode Business Solutions in Siliguri, West Bengal. Our team builds fast Next.js websites, custom business software, brand identity, and organic SEO across North Bengal and India.",
  path: "/about",
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: `About ${SITE_NAME}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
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
          name: "About",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  const [leadMember, ...coreMembers] = teamMembers;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <section className="info-hero">
          <div className="site-shell info-hero-grid">
            <div>
              <span className="info-eyebrow">
                ABOUT AURAKODE · SILIGURI, WEST BENGAL
              </span>
              <h1>
                Web design, software &amp; SEO <em>built for real growth.</em>
              </h1>
              <p>
                AuraKode Business Solutions is a Siliguri-based web development,
                branding, and technical SEO studio serving businesses across
                North Bengal, India, and international markets. We connect brand
                identity, fast websites, and organic search visibility into one
                clear system.
              </p>
              <Link className="info-button" href="/contact">
                Start a conversation
              </Link>
            </div>
            <div className="info-hero-image">
              <Image
                src="/ui-visuals/hero-identity.jpg"
                alt="AuraKode Business Solutions web design and brand identity studio in Siliguri"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell info-two-col">
            <div>
              <span className="info-eyebrow">OUR APPROACH</span>
              <h2>Engineering, design &amp; search working together.</h2>
            </div>
            <div className="info-prose">
              <p>
                Most agencies separate branding, website development, and
                SEO—leaving businesses with slow sites that look decent but
                never rank on Google. We build from the ground up with clean
                Next.js code, clear visual identity, and search-intent
                architecture baked into every page.
              </p>
              <p>
                You can start with one focused deliverable—a company website,
                e-commerce catalog, custom internal tool, brand identity, or
                local SEO overhaul. We finalize scope, milestones, and
                deliverables before development begins.
              </p>
            </div>
          </div>
        </section>

        {/* Core Capabilities + Internal Links to Service Pages */}
        <section className="info-section info-soft">
          <div className="site-shell">
            <span className="info-eyebrow">WHAT WE DO</span>
            <h2>Core services in Siliguri &amp; across India.</h2>
            <div className="info-card-grid">
              <article>
                <h3>Websites &amp; Business Systems</h3>
                <p>
                  High-speed Next.js websites, B2B product catalogs, e-commerce
                  storefronts, and custom internal dashboards built to convert.
                </p>
                <Link href="/services/website-design-siliguri">
                  Website design in Siliguri
                </Link>
              </article>
              <article>
                <h3>Brand Identity &amp; Design</h3>
                <p>
                  Distinctive logos, typography, visual guidelines, and
                  marketing assets that give your business consistent
                  recognition.
                </p>
                <Link href="/services/branding-siliguri">
                  Branding agency in Siliguri
                </Link>
              </article>
              <article>
                <h3>Technical &amp; Local SEO</h3>
                <p>
                  On-page optimization, structured schema, Core Web Vitals, and
                  Google Business Profile growth for organic leads without ads.
                </p>
                <Link href="/services/seo-siliguri">
                  SEO services in Siliguri
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* 7-Member Editorial Team Section (1 Spotlight + 3x2 Grid) */}
        <section className="info-section" id="team">
          <div className="site-shell">
            <div className="info-team-head">
              <div>
                <span className="info-eyebrow">OUR TEAM · 07 SPECIALISTS</span>
                <h2>
                  The builders, designers &amp; strategists behind AuraKode.
                </h2>
              </div>
              <p>
                A focused, multidisciplinary crew in Siliguri combining software
                engineering, brand design, and organic SEO under one roof.
              </p>
            </div>

            {leadMember && (
              <article className="info-team-lead">
                <div className="info-team-visual">
                  {leadMember.photo ? (
                    <Image
                      src={leadMember.photo}
                      alt={`${leadMember.name} — ${leadMember.role} at AuraKode`}
                      fill
                      sizes="(max-width: 800px) 100vw, 340px"
                    />
                  ) : (
                    <div className="info-team-placeholder" aria-hidden="true">
                      <span className="info-team-index">
                        {leadMember.index}
                      </span>
                      <span className="info-team-monogram">
                        {leadMember.initials}
                      </span>
                      <span className="info-team-badge">
                        {leadMember.department}
                      </span>
                    </div>
                  )}
                </div>
                <div className="info-team-body">
                  <div className="info-team-meta">
                    <span>{leadMember.index}</span>
                    <span>{leadMember.department}</span>
                  </div>
                  <h3>{leadMember.name}</h3>
                  <span className="info-team-role">{leadMember.role}</span>
                  <p>{leadMember.specialty}</p>
                  <div className="info-team-tags">
                    {leadMember.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            )}

            <div className="info-team-grid">
              {coreMembers.map((member) => (
                <article className="info-team-card" key={member.id}>
                  <div className="info-team-visual">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.role} at AuraKode`}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="info-team-placeholder" aria-hidden="true">
                        <span className="info-team-index">{member.index}</span>
                        <span className="info-team-monogram">
                          {member.initials}
                        </span>
                        <span className="info-team-badge">
                          {member.department}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="info-team-body">
                    <h3>{member.name}</h3>
                    <span className="info-team-role">{member.role}</span>
                    <p>{member.specialty}</p>
                    <div className="info-team-tags">
                      {member.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why AuraKode — E-E-A-T Trust & Standards Block */}
        <section className="info-section info-soft">
          <div className="site-shell info-two-col">
            <div>
              <span className="info-eyebrow">WHY BUSINESSES CHOOSE US</span>
              <h2>Built for speed, ownership &amp; long-term ranking.</h2>
            </div>
            <div className="info-prose">
              <p>
                <strong>No bloated templates:</strong> We engineer custom
                Next.js and full-stack web systems that load fast on Indian
                mobile networks and pass Google Core Web Vitals cleanly.
              </p>
              <p>
                <strong>Organic-first architecture:</strong> Every page ships
                with clean URLs, structured metadata, schema markup, and
                conversion paths designed to earn enquiries without permanent ad
                spend.
              </p>
              <p>
                <strong>Direct communication &amp; clear milestones:</strong>{" "}
                You work directly with the builders—from discovery in Siliguri
                or over WhatsApp to final deployment and post-launch handover.
              </p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="site-shell">
            <span className="info-eyebrow">SELECTED EXPERIENCE</span>
            <h2>Live websites &amp; e-commerce builds.</h2>
            <div className="info-card-grid">
              <article>
                <h3>ConEquiparts</h3>
                <p>
                  A public heavy-equipment parts catalog and B2B enquiry
                  experience. Worked on as a freelancer at Techno Imagine.
                </p>
                <Link href="/projects/conequiparts">
                  Explore ConEquiparts case study
                </Link>
              </article>
              <article>
                <h3>Online Parts</h3>
                <p>
                  Fast spare-parts discovery platform with a direct buyer
                  enquiry path. Worked on as a freelancer at Techno Imagine.
                </p>
                <Link href="/projects/online-parts">
                  Explore Online Parts case study
                </Link>
              </article>
              <article>
                <h3>Shift.Store</h3>
                <p>
                  A home and lifestyle e-commerce storefront with product
                  search, cart, and order tracking.
                </p>
                <Link href="/projects/shift-store">
                  Explore Shift.Store case study
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="info-cta">
          <div className="site-shell">
            <span className="info-eyebrow">SERVICE AREAS</span>
            <h2>Based in Siliguri. Serving North Bengal &amp; India.</h2>
            <p>
              We work closely with businesses across Siliguri, Darjeeling,
              Kalimpong, Jalpaiguri, Gangtok, West Bengal, and pan-India—and
              welcome international projects by enquiry.
            </p>
            <Link className="info-button" href="/contact">
              Contact AuraKode
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
