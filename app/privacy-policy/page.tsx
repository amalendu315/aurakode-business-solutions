import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/lib/whatsapp";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How AuraKode Business Solutions in Siliguri handles information shared through aurakode.in, WhatsApp, phone calls, email, and third-party website tools.",
  path: "/privacy-policy",
});

const privacyJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/privacy-policy#webpage`,
      url: `${SITE_URL}/privacy-policy`,
      name: `Privacy Policy — ${SITE_NAME}`,
      dateModified: "2026-12-01",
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
          name: "Privacy Policy",
          item: `${SITE_URL}/privacy-policy`,
        },
      ],
    },
  ],
};

const sections = [
  { id: "who-we-are", label: "Who we are" },
  { id: "information-shared", label: "Information you share" },
  { id: "website-data", label: "Website data & cookies" },
  { id: "sharing-retention", label: "Sharing & retention" },
  { id: "your-rights", label: "Your rights" },
  { id: "policy-updates", label: "Policy updates" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <PageHero
          currentPage="Privacy Policy"
          eyebrow="LEGAL & TRANSPARENCY"
          title={<>Privacy <em>policy.</em></>}
          description={
            <>
              A clear explanation of how information is handled when you visit{" "}
              <strong>aurakode.in</strong> or contact AuraKode Business Solutions.
            </>
          }
          details={<time dateTime="2026-12-01">Last updated: 1 December 2026</time>}
        />

        <article className="site-shell info-document">
          {/* Plain-English Summary Card */}
          <div
            className="info-doc-summary"
            aria-label="Privacy policy highlights"
          >
            <div>
              <span>DATA COLLECTION</span>
              <p>No website forms or stored lead databases on aurakode.in.</p>
            </div>
            <div>
              <span>DIRECT ENQUIRIES</span>
              <p>
                We only receive what you choose to send via WhatsApp, phone, or
                email.
              </p>
            </div>
            <div>
              <span>DATA SALES</span>
              <p>
                We never sell, rent, or trade your project brief or contact
                details.
              </p>
            </div>
          </div>

          {/* Section Jump Links */}
          <nav className="info-doc-nav" aria-label="Policy sections">
            {sections.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <section id="who-we-are">
            <h2>1. Who we are</h2>
            <p>
              <strong>AuraKode Business Solutions</strong> is a web development,
              brand identity, and technical SEO studio based in Siliguri, West
              Bengal, India. For any questions about this policy or information
              you have shared with us, email{" "}
              <a href="mailto:admin@aurakode.in">admin@aurakode.in</a> or call{" "}
              <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE_DISPLAY}</a>.
            </p>
          </section>

          <section id="information-shared">
            <h2>2. Information you choose to share</h2>
            <p>
              When you contact us by email, phone, or WhatsApp, we receive the
              details you choose to share—such as your name, phone number, email
              address, business name, website URL, and project requirements. We
              use this information strictly to reply to your enquiry, prepare a
              project scope or quote, and deliver agreed services.
            </p>
            <p>
              This website does not collect form submissions or store your
              enquiries in an on-site database. Initiating a WhatsApp chat or
              email takes you to those respective platforms, where their own
              privacy policies also apply.
            </p>
          </section>

          <section id="website-data">
            <h2>3. Website data, cookies &amp; third-party services</h2>
            <p>
              Our hosting infrastructure processes standard server logs (such as
              IP address, browser type, and request timestamps) to serve pages
              reliably and protect the site from abuse.
            </p>
            <p>
              The site loads Google Tag Manager, which may load analytics or
              measurement tags configured for aurakode.in. Depending on active
              tags, cookies or similar storage technologies may be used to
              understand aggregate site traffic. Our{" "}
              <Link href="/contact">Contact page</Link> also embeds a Google Map
              of Siliguri that loads when scrolled into view. You can block or
              clear cookies anytime through your browser settings.
            </p>
          </section>

          <section id="sharing-retention">
            <h2>4. Sharing &amp; retention</h2>
            <p>
              We rely on trusted infrastructure providers for web hosting,
              email, messaging, and analytics. We do not sell your personal
              information or client project details to third parties. We retain
              direct correspondence only for as long as reasonably required to
              handle your enquiry, manage an active or completed project, or
              meet legal and accounting obligations.
            </p>
          </section>

          <section id="your-rights">
            <h2>5. Your rights &amp; data requests</h2>
            <p>
              You may request access to, correction of, or deletion of any
              personal information you have shared directly with us—consistent
              with applicable Indian data protection standards. Send your
              request to{" "}
              <a href="mailto:admin@aurakode.in">admin@aurakode.in</a> and we
              will respond within a reasonable timeframe.
            </p>
          </section>

          <section id="policy-updates">
            <h2>6. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy whenever our website tools,
              legal requirements, or business practices change. The &ldquo;Last
              updated&rdquo; date at the top reflects the latest revision.
            </p>
          </section>

          <div className="info-doc-footer">
            <span>Related pages:</span>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/contact">Contact AuraKode</Link>
            <Link href="/about">About Us</Link>
          </div>
        </article>
      </main>
    </>
  );
}
