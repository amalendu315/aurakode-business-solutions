"use client";

import { useState } from "react";
import { ArrowUpRight, Calculator, Check, ChevronRight } from "lucide-react";
import { formatPrice, storeEnquiryUrl, storePackages } from "@/lib/pricing";
import styles from "./pricing-page.module.css";

export function StoreFinder() {
  const [selected, setSelected] = useState("store-launch");
  const [includeProfile, setIncludeProfile] = useState(false);
  const plan = storePackages.find(({ id }) => id === selected) ?? storePackages[0];
  const total = plan.amount + (includeProfile ? plan.profileAmount ?? 0 : 0);

  return (
    <section className={styles.finder} id="store-finder" aria-labelledby="store-finder-title">
      <div className={styles.finderTop}>
        <span className={styles.finderIcon}><Calculator size={21} aria-hidden="true" /></span>
        <h2 id="store-finder-title">Find your store package</h2>
      </div>

      <fieldset className={styles.choices}>
        <legend>What do you need to do?</legend>
        <div>
          {storePackages.map(({ id, goal }) => (
            <label key={id}>
              <input
                type="radio"
                name="store-goal"
                value={id}
                checked={selected === id}
                onChange={() => setSelected(id)}
              />
              <span>{goal}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.estimate} aria-live="polite" aria-atomic="true">
        <div>
          <h3>{plan.name}</h3>
          <span>Estimated one-time total</span>
        </div>
        <strong>{formatPrice(total)}</strong>
      </div>

      {plan.profileAmount === undefined ? (
        <p className={styles.profileIncluded}><Check size={16} aria-hidden="true" /> Google Business Profile setup included</p>
      ) : (
        <label className={styles.addOn}>
          <input type="checkbox" checked={includeProfile} onChange={(event) => setIncludeProfile(event.target.checked)} />
          <span>Add Google Business Profile setup</span>
          <strong>+{formatPrice(plan.profileAmount)}</strong>
        </label>
      )}

      <p className={styles.finderNote}>Before applicable taxes and third-party fees.</p>
      <div className={styles.finderActions}>
        <a className={styles.finderCta} href={storeEnquiryUrl(plan, includeProfile)} target="_blank" rel="noopener noreferrer">
          Ask on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className={styles.finderDetail} href={`#${plan.id}`}>
          Package details <ChevronRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
