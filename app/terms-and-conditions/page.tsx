import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/lib/whatsapp";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Read the terms for using AuraKode’s website and making enquiries about its web design, software, branding, and SEO services.",
  path: "/terms-and-conditions",
});

const termsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/terms-and-conditions#webpage`,
      url: `${SITE_URL}/terms-and-conditions`,
      name: `Terms & Conditions — ${SITE_NAME}`,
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
          name: "Terms & Conditions",
          item: `${SITE_URL}/terms-and-conditions`,
        },
      ],
    },
  ],
};

const sections = [
  { id: "using-this-website", label: "Using this website" },
  { id: "enquiries-scope", label: "Enquiries & scope" },
  { id: "portfolio-links", label: "Portfolio & links" },
  { id: "intellectual-property", label: "Website content" },
  { id: "updates-contact", label: "Updates & contact" },
];

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(termsJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="info-page" id="main-content">
        <PageHero
          currentPage="Terms & Conditions"
          eyebrow="LEGAL & TRANSPARENCY"
          title={<>Terms &amp; <em>conditions.</em></>}
          description={
            <>
              Plain-English terms for browsing <strong>aurakode.in</strong> and
              enquiring about projects with AuraKode Business Solutions.
            </>
          }
          details={<time dateTime="2026-12-01">Last updated: 1 December 2026</time>}
        />

        <article className="site-shell info-document">
          {/* Plain-English Summary Card */}
          <div className="info-doc-summary" aria-label="Terms highlights">
            <div>
              <span>PROJECT TERMS</span>
              <p>
                Scope, pricing, and timelines are always agreed separately in
                writing.
              </p>
            </div>
            <div>
              <span>PORTFOLIO CREDITS</span>
              <p>
                Client brands, logos, and live sites remain owned by their
                respective owners.
              </p>
            </div>
            <div>
              <span>JURISDICTION</span>
              <p>
                Operated by AuraKode Business Solutions from Siliguri, West
                Bengal, India.
              </p>
            </div>
          </div>

          {/* Section Jump Links */}
          <nav className="info-doc-nav" aria-label="Terms sections">
            {sections.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <section id="using-this-website">
            <h2>1. Using this website</h2>
            <p>
              You may browse <strong>aurakode.in</strong> to learn about
              AuraKode Business Solutions, explore our web design, branding, and
              SEO services, review case studies, and contact us. Please do not
              misuse the website, scrape content for deceptive purposes, or
              attempt to disrupt its availability or security.
            </p>
          </section>

          <section id="enquiries-scope">
            <h2>2. Information &amp; project enquiries</h2>
            <p>
              The pages on this website describe our general capabilities and
              process. Nothing on the site constitutes a binding quotation,
              fixed-price offer, or guarantee of a specific search ranking or
              commercial outcome.
            </p>
            <p>
              Sending a message via WhatsApp, email, or phone does not create a
              client relationship on its own. Every project&apos;s deliverables,
              pricing, payment milestones, and timelines are finalized
              separately in writing before work begins.
            </p>
          </section>

          <section id="portfolio-links">
            <h2>3. Portfolio &amp; external links</h2>
            <p>
              Case study pages link to live third-party websites that may be
              updated, redesigned, or taken offline independently of AuraKode.{" "}
              <Link href="/projects/conequiparts">ConEquiparts</Link> and{" "}
              <Link href="/projects/online-parts">Online Parts</Link> are
              presented as freelance projects completed at Techno Imagine.
              Displaying a project in our portfolio does not transfer ownership
              of that client&apos;s brand, trademarks, or website content to
              AuraKode.
            </p>
          </section>

          <section id="intellectual-property">
            <h2>4. Website content &amp; intellectual property</h2>
            <p>
              AuraKode&apos;s brand name, visual identity, custom copy, and
              original code on this website are provided for viewing and
              enquiry. Please ask for written permission before reusing them for
              any commercial purpose. Third-party trademarks, client names, and
              product images remain the property of their respective owners.
            </p>
          </section>

          <section id="updates-contact">
            <h2>5. Updates &amp; contact</h2>
            <p>
              We may revise these Terms &amp; Conditions as our services or
              website evolve; the &ldquo;Last updated&rdquo; date above reflects
              the current version. For questions, email{" "}
              <a href="mailto:admin@aurakode.in">admin@aurakode.in</a> or call{" "}
              <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE_DISPLAY}</a>.
            </p>
          </section>

          <div className="info-doc-footer">
            <span>Related pages:</span>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/contact">Contact AuraKode</Link>
            <Link href="/about">About Us</Link>
          </div>
        </article>
      </main>
    </>
  );
}
