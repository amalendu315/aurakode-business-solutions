"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { softwareGroup, softwareTemplates } from "@/lib/software-templates";
import { templateGroups, websiteTemplates, websiteTemplatesPath } from "@/lib/website-templates";
import styles from "./templates.module.css";

const filters = ["All templates", softwareGroup, ...templateGroups] as const;
type Filter = (typeof filters)[number];
type Template = (typeof websiteTemplates)[number] | (typeof softwareTemplates)[number];

function TemplateCard({ template }: { template: Template }) {
  const software = "kind" in template;
  return (
    <article className={styles.card}>
      <Link
        href={`${websiteTemplatesPath}/${template.slug}`}
        className={styles.tiltLink}
        aria-label={`Preview ${template.name}`}
      >
        <div className={`${styles.cover} ${software ? styles.softwareCover : ""}`} data-template={template.slug} aria-hidden="true">
          <div className={styles.screen}>
            <div className={styles.browserBar}><i /><i /><i /><span>{template.name}</span></div>
            {software ? (
              <div className={styles.mockWorkspace} data-app={template.kind}>
                <div className={styles.mockSidebar}><b>{template.name.slice(0, 1)}</b><i /><i /><i /></div>
                <div className={styles.mockWorkspaceMain}>
                  <strong>{template.headline}</strong>
                  <div className={styles.mockMetrics}>{template.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
                  <div className={styles.mockRecords}><i /><i /><i /></div>
                </div>
              </div>
            ) : template.previewImage ? (
              <div className={styles.siteCapture}>
                <Image src={template.previewImage} alt="" fill unoptimized />
              </div>
            ) : (
              <div className={styles.mockSite}>
                <div><span>{template.category}</span><strong>{template.headline}</strong></div>
                <div className={styles.mockImage}>
                  <Image src={`/template-sites/${template.slug}.webp`} alt="" fill unoptimized />
                </div>
              </div>
            )}
          </div>
          <div className={styles.depth} />
        </div>
        <div className={styles.cardBody}>
          <span className={styles.category}>{template.category}</span>
          <h3>{template.name}</h3>
          <p>{template.description}</p>
          <ul className={styles.features} aria-label="Example features">
            {template.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <span className={styles.cardAction}>{software ? "Open interactive demo" : "Explore website"} <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}

export function TemplateGallery() {
  const [filter, setFilter] = useState<Filter>("All templates");
  useEffect(() => {
    const alignWithAnchor = () => {
      if (window.location.hash === "#custom-apps") setFilter(softwareGroup);
      if (window.location.hash === "#template-library") setFilter("All templates");
    };
    const alignWithLink = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const href = link?.getAttribute("href");
      if (href === "#custom-apps") setFilter(softwareGroup);
      if (href === "#template-library") setFilter("All templates");
    };
    alignWithAnchor();
    window.addEventListener("hashchange", alignWithAnchor);
    document.addEventListener("click", alignWithLink);
    return () => {
      window.removeEventListener("hashchange", alignWithAnchor);
      document.removeEventListener("click", alignWithLink);
    };
  }, []);
  const apps = filter === "All templates" || filter === softwareGroup ? softwareTemplates : [];
  const websites = filter === "All templates"
    ? websiteTemplates
    : websiteTemplates.filter((template) => template.group === filter);

  return (
    <section id="template-library" className={styles.showroom} aria-label="Templates and software demos">
      <div className="site-shell">
        <div className={styles.filterBar} role="tablist" aria-label="Template types">
          {filters.map((option, index) => (
            <button
              key={option}
              type="button"
              id={`template-tab-${index}`}
              role="tab"
              aria-selected={filter === option}
              aria-controls="template-results"
              tabIndex={filter === option ? 0 : -1}
              onClick={() => setFilter(option)}
              onKeyDown={(event) => {
                const directions: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: filters.length - 1 - index };
                const direction = directions[event.key];
                if (direction === undefined) return;
                event.preventDefault();
                const next = (index + direction + filters.length) % filters.length;
                setFilter(filters[next]);
                document.getElementById(`template-tab-${next}`)?.focus();
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <div id="template-results" role="tabpanel" aria-labelledby={`template-tab-${filters.indexOf(filter)}`} tabIndex={0}>
        <p className={styles.resultCount} aria-live="polite">{apps.length + websites.length} templates</p>
        {websites.length > 0 && (
          <section className={styles.galleryGroup} aria-labelledby="website-template-heading">
            <h2 id="website-template-heading">Website templates</h2>
            <div className={styles.grid}>{websites.map((template) => <TemplateCard key={template.slug} template={template} />)}</div>
          </section>
        )}
        <div id="custom-apps" className={styles.galleryGroup}>
          {apps.length > 0 && (
            <section aria-labelledby="software-template-heading">
              <h2 id="software-template-heading">Custom software demos</h2>
              <div className={styles.grid}>{apps.map((template) => <TemplateCard key={template.slug} template={template} />)}</div>
            </section>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
