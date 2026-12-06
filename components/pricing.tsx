import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { brochurePath, coreOffers, marketingPricingPath, marketingPricingSection, pricingPath, servicePricing, startingPrice } from "@/lib/pricing";
import styles from "./pricing.module.css";

function BrochureLink() {
  return (
    <a className={`${styles.button} ${styles.secondary}`} href={brochurePath} download>
      <Download size={17} aria-hidden="true" /> Download brochure (PDF)
    </a>
  );
}

export function PricingLinks({ placement = "panel" }: { placement?: "panel" | "footer" }) {
  return (
    <div className={styles.actions} data-placement={placement}>
      <Link className={`${styles.button} ${styles.primary}`} href={pricingPath}>
        View pricing <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
      <BrochureLink />
    </div>
  );
}

export function PricingSummary() {
  return (
    <section className={`site-shell ${styles.summary}`} aria-labelledby="pricing-summary">
      <div className={styles.panel}>
        <h2 id="pricing-summary">What does it cost to get started?</h2>
        <ul className={styles.rates}>
          {coreOffers.map((offer) => (
            <li key={offer.name}>
              <span>{offer.name}</span>
              <strong className={styles.amount}>{startingPrice(offer)}</strong>
            </li>
          ))}
        </ul>
        <p className={styles.note}>Starting fees reflect the listed scope. We agree the final scope and quote in writing.</p>
        <p className={styles.note}><Link href={marketingPricingPath}>Compare digital marketing and social media packages <ArrowUpRight size={14} aria-hidden="true" /></Link></p>
        <PricingLinks />
      </div>
    </section>
  );
}

export function ServicePricing({ slug }: { slug: string }) {
  const pricing = servicePricing[slug];
  if (!pricing) return null;

  return (
    <section className={`site-shell ${styles.service}`} aria-labelledby="service-pricing">
      <div className={styles.panel}>
          <h2 id="service-pricing">{pricing.section === marketingPricingSection ? "Packages and starting prices" : "Pricing for this service"}</h2>
        <ul className={styles.rates}>
          {pricing.offers.map((offer) => (
            <li key={offer.name}>
              <span>{offer.name}</span>
              <strong className={styles.amount}>{startingPrice(offer)}</strong>
              <p>{offer.description}</p>
            </li>
          ))}
        </ul>
        {pricing.note && <p className={styles.note}>{pricing.note}</p>}
        <div className={styles.actions}>
          <Link className={`${styles.button} ${styles.primary}`} href={`${pricingPath}#${pricing.section}`}>
            {pricing.section === "online-stores" ? "Compare store packages" : "See pricing and scope"}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
