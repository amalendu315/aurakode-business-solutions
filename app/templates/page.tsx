import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbs, buildMetadata, canonicalUrl, SITE_URL } from "@/lib/seo";
import { websiteDesignPath, websiteTemplates, websiteTemplatesPath } from "@/lib/website-templates";
import { softwareDesignPath, softwareTemplates } from "@/lib/software-templates";
import { TemplateGallery } from "./template-gallery";
import styles from "./templates.module.css";

export const metadata = buildMetadata({
  title: "Website Templates & Custom Software Demos",
  description: "Explore complete sample websites from AuraKode, including business websites, online stores, CRMs, inventory dashboards and client portals.",
  path: websiteTemplatesPath,
});

const templateSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: canonicalUrl(websiteTemplatesPath),
      name: "Website Templates & Custom Software Demos",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [...websiteTemplates, ...softwareTemplates].map(({ name, slug }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: canonicalUrl(`${websiteTemplatesPath}/${slug}`),
        })),
      },
    },
    breadcrumbs([{ name: "Templates", path: websiteTemplatesPath }]),
  ],
};

export default function WebsiteTemplatesPage() {
  return (
    <main id="main-content" className={styles.gallery}>
      <JsonLd data={templateSchema} />
      <PageHero
        compactOnPhone
        currentPage="Templates"
        eyebrow="WEBSITE TEMPLATES & SOFTWARE DEMOS"
        title={<>Explore websites and <em>working software.</em></>}
        description="Browse a complete sample website as a customer, or try a CRM, inventory or operations workflow as a team member."
        actions={[
          { href: "#template-library", label: "Browse templates" },
          { href: "#custom-apps", label: "See custom software" },
        ]}
        image={{ src: "/ui-visuals/digital-systems.jpg", alt: "Connected website, mobile screen and business dashboard", caption: ["AURAKODE", "TEMPLATE GALLERY"] }}
      />
      <TemplateGallery />
      <div className={`site-shell ${styles.note}`}>
        <p>We’ll agree on your pages, features and pricing before we build.</p>
        <Link href={websiteDesignPath}>Explore Website Design <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href={softwareDesignPath}>Explore Custom Software <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </main>
  );
}
