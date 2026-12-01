import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Compass,
  Globe,
  MapPin,
  MessageCircle,
  Navigation,
  Zap,
} from "lucide-react";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { locationPages } from "@/lib/locations";
import { whatsappUrl } from "@/lib/whatsapp";
import "./locations.css";

export const metadata = buildMetadata({
  title: "Service Areas Across Siliguri, North Bengal, Sikkim & West Bengal",
  description:
    "Based in Siliguri, AuraKode builds fast Next.js websites, custom business software, branding, and organic SEO for businesses in Darjeeling, Kalimpong, Gangtok, Kolkata, Jalpaiguri, and across West Bengal.",
  path: "/locations",
});

const locationsHubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/locations#webpage`,
      url: `${SITE_URL}/locations`,
      name: `Service Areas — ${SITE_NAME}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Locations",
          item: `${SITE_URL}/locations`,
        },
      ],
    },
  ],
};

const deliveryPillars = [
  {
    index: "01",
    title: "Siliguri HQ Advantage",
    detail:
      "Meet in person across Siliguri or coordinate directly over WhatsApp & video calls with zero time-zone friction.",
  },
  {
    index: "02",
    title: "Hill & Regional 4G Speed",
    detail:
      "Next.js server-rendered pages load fast even on Darjeeling, Kalimpong, and Gangtok mobile networks.",
  },
  {
    index: "03",
    title: "Hyperlocal Search Silos",
    detail:
      "Keyword architecture, JSON-LD schema, and Google Business Profile alignment tuned for regional buyer intent.",
  },
  {
    index: "04",
    title: "Pan-India & Global Scale",
    detail:
      "Clean Git codebases, UPI/Razorpay checkout, and Linux VPS reliability built to scale far beyond local borders.",
  },
];

const coreServiceLinks = [
  {
    title: "Website Design Siliguri",
    note: "Fast Next.js company websites built to convert local searches into calls and WhatsApp leads.",
    href: "/services/website-design-siliguri",
  },
  {
    title: "Hotel & Homestay Websites",
    note: "Direct-booking hospitality websites for Darjeeling, Kalimpong, Sikkim & Dooars with zero OTA fees.",
    href: "/services/hotel-homestay-website-darjeeling-sikkim",
  },
  {
    title: "Organic SEO & Local Ranking",
    note: "Technical SEO, structured schema, and Google Maps visibility without permanent ad spend.",
    href: "/services/seo-siliguri",
  },
];

export default function LocationsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationsHubJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="ak-loc" id="main-content">
        {/* 1. LIGHT FROSTED HERO */}
        <section className="loc-hero">
          <div className="site-shell">
            <nav className="loc-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">Locations</span>
            </nav>

            <div className="loc-hero-center">
              <span className="loc-pill">
                <span className="loc-pulse" aria-hidden="true" />
                SERVICE AREAS · SILIGURI HQ &amp; NORTH BENGAL
              </span>
              <h1>
                Serving Siliguri, North Bengal, Sikkim{" "}
                <em>&amp; West Bengal.</em>
              </h1>
              <p>
                AuraKode Business Solutions is headquartered in Siliguri, West
                Bengal, and partners with businesses across the hills, plains,
                Kolkata, pan-India, and international markets.
              </p>
            </div>

            {/* Quick Regional Jump Bar */}
            <nav className="loc-quick-regions" aria-label="Regional hubs">
              {locationPages.map((loc) => (
                <Link key={loc.slug} href={`/locations/${loc.slug}`}>
                  <MapPin size={14} aria-hidden="true" />
                  <span>{loc.region}</span>
                </Link>
              ))}
            </nav>

            {/* 4 Glass Coverage KPIs */}
            <div className="loc-kpi-grid">
              <div className="loc-kpi-card">
                <div className="loc-kpi-icon">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <strong>Siliguri</strong>
                <span>Studio Headquarters</span>
              </div>
              <div className="loc-kpi-card">
                <div className="loc-kpi-icon">
                  <Compass size={19} aria-hidden="true" />
                </div>
                <strong>{locationPages.length}+ Hubs</strong>
                <span>Dedicated Regional Pages</span>
              </div>
              <div className="loc-kpi-card">
                <div className="loc-kpi-icon">
                  <Zap size={19} aria-hidden="true" />
                </div>
                <strong>4G Tuned</strong>
                <span>Fast on Hill Networks</span>
              </div>
              <div className="loc-kpi-card">
                <div className="loc-kpi-icon">
                  <Globe size={19} aria-hidden="true" />
                </div>
                <strong>India + Global</strong>
                <span>Remote Delivery Ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. REGIONAL HUBS GLASS GRID */}
        <section className="loc-section loc-section-light">
          <div className="site-shell">
            <div className="loc-head-row">
              <div>
                <span className="loc-eyebrow">REGIONAL HUBS</span>
                <h2>
                  Explore how we help businesses <em>in your region.</em>
                </h2>
              </div>
              <p>
                Select your city or corridor to view local industries we serve,
                areas covered, and regional SEO strategies.
              </p>
            </div>

            <div className="loc-hub-grid">
              {locationPages.map((loc, idx) => (
                <article className="loc-hub-card" key={loc.slug}>
                  <div className="loc-hub-top">
                    <span className="loc-hub-badge">
                      <Navigation size={12} aria-hidden="true" />
                      {loc.localAreas.length} Local Areas
                    </span>
                    <span className="loc-hub-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{loc.region}</h3>
                  <p>{loc.description}</p>

                  <div
                    className="loc-hub-areas"
                    aria-label={`Areas in ${loc.region}`}
                  >
                    {loc.localAreas.slice(0, 4).map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                    {loc.localAreas.length > 4 && (
                      <span>+{loc.localAreas.length - 4} more</span>
                    )}
                  </div>

                  <Link
                    className="loc-card-link"
                    href={`/locations/${loc.slug}`}
                  >
                    Explore {loc.region} services{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DARK OBSIDIAN REGIONAL DELIVERY BAND */}
        <section className="loc-section loc-section-dark">
          <div className="site-shell">
            <div className="loc-head-row">
              <div>
                <span className="loc-eyebrow loc-eyebrow-light">
                  BUILT FOR REGIONAL GROWTH
                </span>
                <h2>
                  Local market understanding. <em>Modern engineering.</em>
                </h2>
              </div>
              <p>
                Whether you run a homestay in Kalimpong, a B2B distributor in
                Siliguri, or a growing brand in Kolkata, our workflow stays
                direct and transparent.
              </p>
            </div>

            <div className="loc-dark-grid loc-dark-grid-4">
              {deliveryPillars.map((item) => (
                <article className="loc-dark-card" key={item.title}>
                  <span className="loc-dark-num">{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CORE SILIGURI SERVICES + DARK GLASS CONVERSION CTA */}
        <section className="loc-section loc-section-tint">
          <div className="site-shell">
            <div className="loc-head-row">
              <div>
                <span className="loc-eyebrow">BASED IN SILIGURI</span>
                <h2>
                  Core services across <em>North Bengal &amp; India.</em>
                </h2>
              </div>
              <Link className="loc-card-link" href="/#services">
                View all 6 services{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="loc-three-grid">
              {coreServiceLinks.map((svc) => (
                <article className="loc-glass-card" key={svc.href}>
                  <h3>{svc.title}</h3>
                  <p>{svc.note}</p>
                  <Link className="loc-card-link" href={svc.href}>
                    Explore service{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="loc-cta-card">
              <div className="loc-cta-copy">
                <span className="loc-eyebrow loc-eyebrow-light">
                  START A CONVERSATION
                </span>
                <h2>Looking for a website, system, or local SEO partner?</h2>
                <p>
                  Share your city and rough requirement on WhatsApp or via our
                  contact page—we’ll map out a clear first step.
                </p>
              </div>
              <div className="loc-cta-actions">
                <a
                  className="loc-aqua-btn"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Chat on
                  WhatsApp
                </a>
                <Link className="loc-outline-btn" href="/contact">
                  Contact AuraKode <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
