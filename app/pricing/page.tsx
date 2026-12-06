import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Globe, MapPin, Megaphone, MessageCircle, PanelsTopLeft, Search, ShoppingBag, Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { brochurePath, coreOffers, formatPrice, marketingEnquiryUrl, marketingExtras, marketingOfferGroups, marketingPricingSection, paidAdsPlans, pricingPath, startingPrice, storeEnquiryUrl, storePackages, supportOfferGroups } from "@/lib/pricing";
import { websiteCostGuide } from "@/lib/project-recommendations";
import { breadcrumbs, buildMetadata, canonicalUrl, SITE_URL } from "@/lib/seo";
import { StoreFinder } from "./store-finder";
import styles from "./pricing-page.module.css";

const description = "Compare AuraKode’s pricing for websites, online stores, SEO, social media management, and digital marketing in India. See Meta and Google Ads fees and budget examples.";

export const metadata = buildMetadata({
  title: "Website & Digital Marketing Pricing in Siliguri",
  description,
  path: pricingPath,
});

const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Website & Digital Marketing Pricing in Siliguri",
      description,
      url: canonicalUrl(pricingPath),
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
    },
    breadcrumbs([{ name: "Pricing", path: pricingPath }]),
  ],
};

const [google, website, store] = coreOffers;
const coreTiles = [
  { offer: website, Icon: Globe, className: styles.websiteTile, link: "Explore website design" },
  { offer: store, Icon: ShoppingBag, className: styles.storeTile, link: "Compare store packages" },
  { offer: google, Icon: MapPin, className: styles.googleTile, link: "Explore Google setup" },
];
const supportIcons = [Sparkles, Search, PanelsTopLeft];

export default function PricingPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd data={pricingSchema} />
      <PageHero
        currentPage="Pricing"
        eyebrow="AURAKODE PRICING · SILIGURI & ACROSS INDIA"
        title={<>Know what you’ll <em>pay.</em></>}
        description="Compare starting prices for websites, online stores, branding, SEO, social media marketing, and paid ads."
        actions={[
          { href: "#websites-and-google", label: "Explore pricing" },
          { href: `#${marketingPricingSection}`, label: "See marketing packages" },
          { href: brochurePath, label: "Download brochure (PDF)", download: true },
        ]}
      />
      <div className="site-shell">
        <section className={styles.section} id="websites-and-google" aria-labelledby="core-pricing">
          <header className={styles.sectionHead}>
            <h2 id="core-pricing">Get your business online</h2>
            <Link className={styles.textLink} href={websiteCostGuide}>What affects website costs? <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </header>
          <ul className={styles.grid}>
            {coreTiles.map(({ offer, Icon, className, link }) => (
              <li key={offer.name} className={`${styles.tile} ${styles.offer} ${className}`}>
                <span className={styles.icon}><Icon size={21} aria-hidden="true" /></span>
                <h3>{offer.name}</h3>
                <strong className={styles.cost}>{startingPrice(offer)}</strong>
                <p>{offer.description}</p>
                {offer === google && <p className={styles.small}>The profile is free. The fee covers our setup or optimisation.</p>}
                {offer.href && <Link className={styles.textLink} href={offer.href}>{link} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="online-stores" aria-labelledby="store-pricing">
          <header className={styles.sectionHead}>
            <div>
              <h2 id="store-pricing">Online store packages</h2>
              <p>All three include logo design, brand colours and on-page SEO setup.</p>
            </div>
            <a className={styles.textLink} href="#store-finder">Estimate your store cost <ArrowDown size={16} aria-hidden="true" /></a>
          </header>
          <div className={styles.grid}>
            {storePackages.map((plan) => (
              <article className={`${styles.tile} ${styles.plan}`} id={plan.id} key={plan.id}>
                <h3>{plan.name}</h3>
                <div className={styles.priceLine}><strong>{formatPrice(plan.amount)}</strong><span>one-time</span></div>
                <p>{plan.description}</p>
                <div className={styles.planPerks}>
                  <p><Check size={16} aria-hidden="true" /><span>{plan.profile}{plan.profileAmount !== undefined && <> · {formatPrice(plan.profileAmount)}</>}</span></p>
                  {plan.firstYearIncluded && <p><Check size={16} aria-hidden="true" /><span>First-year hosting, domain and support</span></p>}
                </div>
                <a className={styles.secondary} href={storeEnquiryUrl(plan)} target="_blank" rel="noopener noreferrer">
                  Ask about {plan.name} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}

            <details className={`${styles.tile} ${styles.comparison}`}>
              <summary>Compare packages side by side <ChevronDown size={20} aria-hidden="true" /></summary>
              <table>
                <caption className={styles.visuallyHidden}>Online store package comparison</caption>
                <thead>
                  <tr>
                    <th scope="col">What’s included</th>
                    {storePackages.map(({ id, name }) => <th key={id} scope="col">{name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Package price</th>
                    {storePackages.map(({ id, amount }) => <td key={id}>{formatPrice(amount)}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Core scope</th>
                    {storePackages.map(({ id, description }) => <td key={id}>{description}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Google profile setup</th>
                    {storePackages.map(({ id, profileAmount }) => <td key={id}>{profileAmount === undefined ? "Included" : `${formatPrice(profileAmount)} add-on`}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Domain, hosting &amp; support</th>
                    {storePackages.map(({ id, firstYearIncluded }) => <td key={id}>{firstYearIncluded ? "First year included" : "Quoted separately"}</td>)}
                  </tr>
                </tbody>
              </table>
            </details>

            <StoreFinder />
            <div className={styles.storeTerms}>
              <div className={`${styles.tile} ${styles.terms}`}>
                <h3>Pay in two milestones</h3>
                <div className={styles.milestones}>
                  <div><strong>50%</strong><span>To start</span></div>
                  <div><strong>50%</strong><span>After final delivery</span></div>
                </div>
                <p>Applicable taxes and third-party fees may be extra.</p>
              </div>
              <div className={`${styles.tile} ${styles.terms}`}>
                <h3>First year on Growth &amp; Advanced</h3>
                <p>Domain and hosting, maintenance, bug fixes, new website features and technical support are included for the first year. We register the domain in the business owner’s name.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id={marketingPricingSection} aria-labelledby="marketing-pricing">
          <header className={styles.sectionHead}>
            <div>
              <h2 id="marketing-pricing">Digital marketing packages</h2>
              <p>Choose a one-time audit, a monthly social media plan, or managed ads with a separate media budget.</p>
            </div>
          </header>
          <div className={styles.grid}>
            {marketingOfferGroups.map(({ name, href, offers }) => (
              <article className={`${styles.tile} ${styles.support}`} key={name}>
                <span className={styles.icon}><Megaphone size={21} aria-hidden="true" /></span>
                <h3><Link className={styles.textLink} href={href}>{name} <ArrowUpRight size={16} aria-hidden="true" /></Link></h3>
                <ul>
                  {offers.map((offer) => (
                    <li key={offer.name}>
                      <div>
                        <strong>{offer.name}</strong>
                        <b>{startingPrice(offer)}</b>
                      </div>
                      <p>{offer.description}</p>
                      <a className={styles.marketingQuote} href={marketingEnquiryUrl(offer)} target="_blank" rel="noopener noreferrer">
                        Ask about {offer.name} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className={`${styles.tile} ${styles.terms} ${styles.marketingCosts}`}>
            <h3>Example monthly ad costs</h3>
            <p>Each example adds our starting management fee to an illustrative media budget. We agree on your actual budget before launch.</p>
            <div className={styles.grid}>
              {paidAdsPlans.map(({ name, amount, exampleBudget }) => (
                <div className={styles.adExample} key={name}>
                  <h4>{name}</h4>
                  <p>{formatPrice(amount)} fee + {formatPrice(exampleBudget)} ad spend</p>
                  <strong>{formatPrice(amount + exampleBudget)}/mo</strong>
                </div>
              ))}
            </div>
            <p>{marketingExtras}</p>
          </div>
        </section>

        <section className={styles.section} id="branding-and-support" aria-labelledby="support-pricing">
          <header className={styles.sectionHead}>
            <h2 id="support-pricing">Branding, SEO &amp; software</h2>
          </header>
          <div className={styles.grid}>
            {supportOfferGroups.map(({ name, offers }, index) => {
              const Icon = supportIcons[index];
              return (
                <article className={`${styles.tile} ${styles.support}`} key={name}>
                  <span className={styles.icon}><Icon size={21} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                  <ul>
                    {offers.map((offer) => (
                      <li key={offer.name}>
                        <div>
                          {offer.href ? <Link href={offer.href}>{offer.name} <ArrowUpRight size={14} aria-hidden="true" /></Link> : <strong>{offer.name}</strong>}
                          <b>{startingPrice(offer)}</b>
                        </div>
                        <p>{offer.description}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${styles.tile} ${styles.quote}`} aria-labelledby="written-quote">
          <div>
            <p className={styles.eyebrow}><MessageCircle size={17} aria-hidden="true" /> Custom projects</p>
            <h2 id="written-quote">Get a written quote</h2>
            <p>We confirm deliverables, any recurring or third-party costs, and the final price in writing before work starts.</p>
          </div>
          <Link className={styles.primary} href="/contact">Share your project <ArrowRight size={17} aria-hidden="true" /></Link>
        </section>
      </div>
    </main>
  );
}
