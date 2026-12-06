import { JsonLd } from "@/components/json-ld";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { digitalMarketingPath, paidAdsPath, socialMediaPath } from "@/lib/marketing-services";
import { brochurePath, marketingPricingPath, pricingPath } from "@/lib/pricing";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF, whatsappUrl } from "@/lib/whatsapp";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Our Web Design & Digital Marketing Team in Siliguri",
  description:
    "Contact AuraKode in Siliguri for websites, branding, digital marketing, social media management, local SEO, and paid ads. Reach us by WhatsApp, phone, or email.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: `Contact ${SITE_NAME}`,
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
          name: "Contact",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
  ],
};

const serviceAreas = [
  "Siliguri",
  "Darjeeling",
  "Kalimpong",
  "Jalpaiguri",
  "Gangtok",
  "West Bengal",
  "Pan-India",
  "International (Remote)",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />

      <main className="info-page" id="main-content">
        <PageHero
          currentPage="Contact"
          eyebrow="CONTACT AURAKODE · SILIGURI, WEST BENGAL"
          title={
            <>Start your website, branding or <em>marketing project.</em></>
          }
          description="Tell us what you’re looking to build. We’ll clarify the scope, then share a written quote and timeline before you decide."
          actions={[
            { href: whatsappUrl(), label: "Chat on WhatsApp", newTab: true },
            { href: "mailto:admin@aurakode.in", label: "Email your brief" },
            { href: pricingPath, label: "View pricing" },
            { href: brochurePath, label: "Download brochure (PDF)", download: true },
          ]}
        />

        <section className="info-section">
          <div className="site-shell info-contact-grid">
            <div className="info-contact-methods">
              <article>
                <MessageCircle size={25} aria-hidden="true" />
                <h2>Chat on WhatsApp</h2>
                <p>
                  Fastest way to reach us for website design, custom software,
                  or marketing enquiries. Opens with a prefilled greeting you can edit
                  before sending.
                </p>
                <a
                  className="info-button"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp
                </a>
              </article>

              <article>
                <Phone size={25} aria-hidden="true" />
                <h2>Call us directly</h2>
                <p>
                  Prefer a quick call to discuss scope, timeline, or pricing for
                  your business in Siliguri or anywhere in India? Reach us
                  Monday to Saturday, 10:00 AM – 7:00 PM IST.
                </p>
                <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE_DISPLAY}</a>
              </article>

              <article>
                <Mail size={25} aria-hidden="true" />
                <h2>Email your brief</h2>
                <p>
                  Send your current website URL, project requirements, or
                  reference links. We reply with clear questions and next steps.
                </p>
                <a href="mailto:admin@aurakode.in">admin@aurakode.in</a>
              </article>
            </div>

            <div className="info-map-panel">
              <div className="info-map-heading">
                <MapPin size={23} aria-hidden="true" />
                <div>
                  <h2>Where we are based</h2>
                  <p>Siliguri, West Bengal, India</p>
                </div>
              </div>
              <div className="info-map">
                <iframe
                  title="Map showing AuraKode Business Solutions base in Siliguri, West Bengal"
                  src="https://www.google.com/maps?q=Siliguri%2C%20West%20Bengal%2C%20India&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="info-map-note">
                The map shows our home base in Siliguri, not the limit of our
                service. We operate as a service-area studio without a walk-in
                street office, serving clients across North Bengal, India, and
                internationally.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Siliguri%2C%20West%20Bengal%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Siliguri in Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* Conversion Clarity: What Happens After You Reach Out */}
        <section className="info-section info-soft">
          <div className="site-shell">
            <span className="info-eyebrow">WHAT HAPPENS NEXT</span>
            <h2>From first message to a clear project plan.</h2>
            <div className="info-card-grid">
              <article>
                <h3>01. Share a short brief</h3>
                <p>
                  Tell us your business type, what you want to build or fix, and
                  your existing website link (if you have one). No formal
                  document needed.
                </p>
              </article>
              <article>
                <h3>02. Scope, timeline &amp; quote</h3>
                <p>
                  We review your goals and any existing site, then put the
                  deliverables, milestones, and project costs in writing.
                </p>
              </article>
              <article>
                <h3>03. Build &amp; launch in stages</h3>
                <p>
                  Once approved, we design, engineer, and optimize your project
                  in reviewable stages so you see real progress before launch.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Service Areas + Internal Links to Core Service Pages */}
        <section className="info-section">
          <div className="site-shell info-two-col">
            <div>
              <span className="info-eyebrow">
                SERVICE AREAS &amp; CAPABILITIES
              </span>
              <h2>Serving Siliguri, North Bengal &amp; India.</h2>
              <div className="info-area-pills" aria-label="Locations served">
                {serviceAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>
            <div className="info-prose">
              <p>
                Not sure which package fits your business yet? Explore our
                focused service pages to see deliverables before you message us:
              </p>
              <ul className="info-service-links">
                <li>
                  <Link href="/services/website-design-siliguri">
                    Website Design &amp; Business Systems in Siliguri
                  </Link>
                </li>
                <li>
                  <Link href="/services/branding-siliguri">
                    Brand Identity &amp; Logo Design in Siliguri
                  </Link>
                </li>
                <li>
                  <Link href="/services/seo-siliguri">
                    Technical &amp; Local SEO Services in Siliguri
                  </Link>
                </li>
                <li><Link href={digitalMarketingPath}>Digital Marketing Services in Siliguri</Link></li>
                <li><Link href={socialMediaPath}>Social Media Marketing &amp; Management</Link></li>
                <li><Link href={paidAdsPath}>Meta &amp; Google Ads Management</Link></li>
                <li><Link href={marketingPricingPath}>Compare Marketing Packages</Link></li>
                <li>
                  <Link href="/about">
                    Meet the AuraKode Team &amp; Our Approach
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
