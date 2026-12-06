import { templateDocument } from "@/lib/template-site-html";
import { kesarMithaiDocument, kesarSlug } from "@/lib/kesar-mithai-site";
import { softwareDocument } from "@/lib/software-template-html";
import { crmDocument } from "@/lib/crm-template-html";
import { willowDentalDocument, willowSlug } from "@/lib/willow-dental-site";
import { formaSlug, homeworksSlug, studioTemplateDocument } from "@/lib/studio-template-sites";
import { softwareTemplates } from "@/lib/software-templates";
import { templateSitePath, websiteTemplates } from "@/lib/website-templates";

export const dynamicParams = false;

export function generateStaticParams() {
  const websites = websiteTemplates.flatMap(({ slug, collection, action }) => [
    { segments: [slug] },
    { segments: [slug, collection.slug] },
    { segments: [slug, "about"] },
    { segments: [slug, action.slug] },
    { segments: [`${slug}.html`] },
    ...(slug === kesarSlug ? [{ segments: [slug, "gifting"] }] : []),
    ...collection.items.map((item) => ({ segments: [slug, collection.slug, item.slug] })),
  ]);
  return [...websites, ...softwareTemplates.map(({ slug }) => ({ segments: [slug] }))];
}

export async function GET(_request: Request, context: { params: Promise<{ segments: string[] }> }) {
  const { segments: [slug, ...pages] } = await context.params;
  if (pages.length === 0 && slug.endsWith(".html")) {
    return new Response(null, {
      status: 308,
      headers: { Location: templateSitePath(slug.slice(0, -5)) },
    });
  }

  const template = websiteTemplates.find((entry) => entry.slug === slug);
  const software = softwareTemplates.find((entry) => entry.slug === slug);
  const renderWebsite = {
    [kesarSlug]: kesarMithaiDocument,
    [willowSlug]: willowDentalDocument,
    [formaSlug]: studioTemplateDocument,
    [homeworksSlug]: studioTemplateDocument,
  };
  const document = template
    ? (renderWebsite[slug as keyof typeof renderWebsite] ?? templateDocument)(template, pages)
    : software && pages.length === 0
      ? software.kind === "crm" ? crmDocument() : softwareDocument(software)
      : null;
  if (!document) return new Response("Sample page not found", { status: 404 });

  return new Response(document, {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, follow" },
  });
}
