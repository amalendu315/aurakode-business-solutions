import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Monitor, Smartphone } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbs, buildMetadata, canonicalUrl, SITE_URL } from "@/lib/seo";
import { templateSitePath, websiteDesignPath, websiteTemplates, websiteTemplatesPath } from "@/lib/website-templates";
import { softwareDesignPath, softwareTemplates } from "@/lib/software-templates";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "../templates.module.css";

type Props = { params: Promise<{ slug: string }> };
const templates = [...websiteTemplates, ...softwareTemplates];

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const template = templates.find((item) => item.slug === slug);
  if (!template) notFound();

  return buildMetadata({
    title: `${template.name} · ${"kind" in template ? template.category : template.collection.label + " Website Demo"}`,
    description: `Explore the ${template.name} ${"kind" in template ? "software demo" : "website template"} by AuraKode. ${template.description}`,
    path: `${websiteTemplatesPath}/${slug}`,
    ogImage: "kind" in template ? undefined : template.previewImage ?? `/template-sites/${slug}.webp`,
  });
}

export default async function WebsiteTemplatePreview({ params }: Props) {
  const { slug } = await params;
  const template = templates.find((item) => item.slug === slug);
  if (!template) notFound();

  const site = templateSitePath(slug);
  const software = "kind" in template;
  const path = `${websiteTemplatesPath}/${slug}`;
  const url = canonicalUrl(path);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#demo`,
        name: template.name,
        genre: template.category,
        description: template.description,
        url,
        creator: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en-IN",
      },
      breadcrumbs([{ name: "Templates", path: websiteTemplatesPath }, { name: template.name, path }]),
    ],
  };
  const enquiry = whatsappUrl(`Hi AuraKode, I'd like ${software ? "a custom system" : "a website"} similar to the ${template.name} ${software ? "demo" : "template"} (${template.category}). Can we discuss it for my business?`);

  return (
    <main id="main-content">
      <JsonLd data={schema} />
      <PageHero
        compactOnPhone
        currentPage={template.name}
        parent={{ href: software ? `${websiteTemplatesPath}#custom-apps` : websiteTemplatesPath, label: "Templates" }}
        eyebrow={template.category}
        title={<>{template.name} <em>{software ? "software demo" : "website template"}</em></>}
        description={template.description}
        actions={[
          { href: site, label: software ? "Open workspace" : "Open full site" },
          { href: enquiry, label: "I want something like this", newTab: true },
        ]}
      />
      <fieldset className={`site-shell ${styles.viewer} ${styles.preview}`}>
        <legend className={styles.srOnly}>Preview viewport</legend>
        <input type="radio" name="preview-width" id="preview-desktop" className={styles.viewportRadio} defaultChecked />
        <label htmlFor="preview-desktop"><Monitor size={16} aria-hidden="true" /> Desktop</label>
        <input type="radio" name="preview-width" id="preview-mobile" className={styles.viewportRadio} />
        <label htmlFor="preview-mobile"><Smartphone size={16} aria-hidden="true" /> Mobile</label>
        <div className={styles.frameStage}>
          <iframe
            src={site}
            loading="lazy"
            title={`${template.name} live ${software ? "software" : "website"} preview`}
            sandbox={slug === "kesar-mithai" ? "allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" : "allow-scripts allow-forms"}
          />
        </div>
      </fieldset>
      <section className={`site-shell ${styles.note}`} aria-labelledby="demo-features">
        <div>
          <h2 id="demo-features">What you can try</h2>
          <ul>{template.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          {!software && <p>Open {template.collection.label.toLowerCase()} to browse sample entries, or try the “{template.action.label}” flow using example details.</p>}
        </div>
        <Link href={software ? softwareDesignPath : websiteDesignPath}>
          {software ? "Explore custom software development" : "Explore business website design"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
