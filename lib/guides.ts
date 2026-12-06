import { additionalGuides } from "./guides-additional";
import { marketingGuides } from "./guides-marketing";
import { pricingPath } from "./pricing";
import { b2bCataloguePath } from "./service-pages";

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  readTime: string;
  sources?: { label: string; href: string }[];
  related?: { label: string; href: string }[];
  publishedOn: string;
  updatedOn?: string;
  summary: string;
  intro: string;
  sections: { heading: string; content: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHref: string;
  ctaLabel: string;
};

const guideDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatGuideDate(date: string) {
  return guideDate.format(new Date(date));
}

const originalGuides: Guide[] = [
  {
    slug: "website-design-cost-siliguri-2026",
    title:
      "How Much Does a Business Website Cost in Siliguri & West Bengal? (2026 Price Guide)",
    metaTitle:
      "Website Design Cost in Siliguri & West Bengal (2026 Guide) | AuraKode",
    description:
      "See AuraKode’s starting prices for business websites and online stores, and understand what shapes a custom website quote in Siliguri.",
    eyebrow: "PRICING & BUDGET GUIDE",
    readTime: "6 min read",
    publishedOn: "2026-12-01",
    summary:
      "Compare AuraKode’s starting scopes for business websites and online stores, and see what factors shape an individual quote.",
    intro:
      "Use our starting packages to plan your budget. We confirm the pages, content, features, and integrations you need before sending a written quote.",
    related: [{ label: "AuraKode pricing and packages", href: pricingPath }],
    sections: [
      {
        heading: "1. Starting Packages and Custom Builds",
        content:
          "A Business Website includes up to five mobile-friendly pages, an enquiry form, WhatsApp, Google Maps, and basic on-page SEO. Store Launch includes up to 30 products, online checkout, and product and order management. We quote custom apps and B2B catalogues after reviewing the search, integrations, and admin workflows they need. See the pricing page for current rates and the full store package comparison.",
      },
      {
        heading: "2. What Factors Actually Influence the Quote?",
        content:
          "Pricing is driven by four practical elements: Page count and content readiness (whether you have copy and branding ready), custom functionality (such as searchable spare-parts filters, booking engines, or user portals), third-party integrations (WhatsApp APIs, payment gateways, CRM tools), and technical SEO architecture (structured schema, Core Web Vitals optimization, and XML sitemaps).",
      },
      {
        heading: "3. Hidden Costs to Avoid (Hosting, Domains & Plugins)",
        content:
          "Many cheap agencies lure clients in with low upfront costs, only to lock your domain under their account or saddle you with expensive monthly plugin licenses. Always insist on owning your domain registrar account, source code, and VPS/hosting deployment. At AuraKode, everything is handed over cleanly with zero recurring platform tax.",
      },
      {
        heading: "4. How to Choose the Right Partner in Siliguri",
        content:
          "Look past flashy design agency portfolios and test their live client work on your phone. Does it load instantly? Is the mobile navigation intuitive? Does the site rank on Google for local terms? Choosing a local studio in Siliguri gives you direct communication with the engineers building your site without big-city agency overhead.",
      },
    ],
    ctaTitle: "Ready for a clear, fixed-scope quote for your business?",
    ctaDescription:
      "Tell us what you want to build or improve. We’ll clarify the scope and share a written quote and timeline before you decide.",
    ctaHref: "/contact",
    ctaLabel: "Request a project quote",
  },
  {
    slug: "how-to-rank-on-google-without-ads-siliguri",
    title:
      "How Siliguri Businesses Can Rank on Google Without Running Paid Ads",
    metaTitle:
      "How to Rank on Google Without Ads in Siliguri & India | AuraKode",
    description:
      "Learn how Siliguri businesses can improve organic Google visibility with stronger service pages, technical SEO, and local search.",
    eyebrow: "ORGANIC SEO PLAYBOOK",
    readTime: "7 min read",
    publishedOn: "2026-12-01",
    updatedOn: "2026-12-06",
    summary:
      "Paid ads stop the moment your budget pauses. Discover how technical SEO, search-intent service pages, and Google Business Profile optimization build lasting organic visibility.",
    intro:
      "Start by checking which services already appear in Search Console and which can only be found by searching your business name. Use the pages and enquiries you have today as a baseline before changing the site.",
    sections: [
      {
        heading: "1. Stop Relying on a Single Homepage",
        content:
          "Give distinct services their own useful pages. A local hardware store might have one page for plywood delivery and another for bulk orders, each with its own scope, service area and enquiry steps. Link to those pages from related pages and the service directory.",
      },
      {
        heading: "2. Fix Technical Foundations & Core Web Vitals",
        content:
          "Pick a representative page and confirm it returns a successful response, is linked in the site, and has its preferred URL in the canonical tag and sitemap. Then test it on a phone and address heavy images, layout shifts and slow interactions. Check index status separately in Search Console.",
      },
      {
        heading: "3. Optimize Your Google Business Profile for Google Maps",
        content:
          "Claim or verify your eligible Google Business Profile, choose accurate categories, and keep your hours, contact details and website up to date. Add recent photos and invite customers to share honest feedback. Google describes relevance, distance and prominence as the main factors in local results.",
      },
      {
        heading: "4. Answer Real Customer Objections in FAQs",
        content:
          "Use enquiries, calls and conversations to identify questions your pages leave unanswered. Explain common price factors, service areas and what happens after a customer contacts you. Review non-brand search queries and actual enquiries over time to see which pages need more work.",
      },
    ],
    sources: [
      { label: "Google Search Central: technical SEO", href: "https://developers.google.com/search/docs/fundamentals/get-started" },
      { label: "Google Business Profile: local ranking", href: "https://support.google.com/business/answer/7091" },
    ],
    related: [{ label: "Google Business Profile checklist", href: "/guides/google-business-profile-checklist-north-bengal" }],
    ctaTitle: "Want to audit your site's organic search potential?",
    ctaDescription:
      "Let's review your current website structure, technical speed, and local keyword opportunities together.",
    ctaHref: "/services/seo-siliguri",
    ctaLabel: "Explore our SEO services",
  },
  {
    slug: "nextjs-vs-wordpress-business-websites",
    title:
      "Next.js vs. WordPress for Indian Businesses: Speed, SEO & Maintenance",
    metaTitle:
      "Next.js vs WordPress for Business Websites: Speed & SEO | AuraKode",
    description:
      "Compare Next.js and WordPress for an Indian business website, including performance, editing, maintenance, and SEO trade-offs.",
    eyebrow: "TECHNICAL ARCHITECTURE",
    readTime: "8 min read",
    publishedOn: "2026-12-01",
    updatedOn: "2026-12-06",
    summary:
      "Compare how Next.js and WordPress handle mobile performance, content editing, SEO, and ongoing maintenance.",
    intro:
      "Choose a platform based on who updates the website and what customers need to do. A school that posts frequent notices has different requirements from a supplier that needs part-number search, a dealer portal, and quote requests.",
    sections: [
      {
        heading: "1. Compare the pages your visitors actually use",
        content:
          "Ask for a working example of a homepage and a service or product page. Try both on a phone, then compare loading, layout stability, and interactions. Images, scripts, themes, caching, and hosting can matter more than the name of the framework.",
      },
      {
        heading: "2. Review the SEO controls on your shortlist",
        content:
          "Ask how each build will handle real HTML for public pages, crawlable navigation, editable titles, canonical URLs, sitemaps, and redirects. Next.js can pre-render public content and support custom workflows. WordPress can deliver the same crawl signals when the theme and site configuration support them.",
      },
      {
        heading: "3. Budget for ownership and maintenance",
        content:
          "Both options need maintenance. For WordPress, ask who owns core, theme, and plugin updates. For Next.js, ask who updates the framework and dependencies and maintains hosting and integrations. Confirm who holds the domain and source access, how backups work, and what support costs after launch.",
      },
      {
        heading: "4. Match the platform to your team’s workflow",
        content:
          "WordPress is worth evaluating when editors need familiar publishing workflows with modest custom development. Next.js is worth evaluating when the project centres on a bespoke catalogue, booking flow, or business integration. If staff will edit the site frequently, include the editing interface in the scope whichever platform you choose.",
      },
    ],
    ctaTitle: "Compare options for your business website",
    ctaDescription:
      "Tell us what your customers need to do on the site and who will maintain it. We’ll explain what the scope needs to cover.",
    ctaHref: "/services/website-design-siliguri",
    ctaLabel: "Explore website development",
  },
  {
    slug: "direct-bookings-hotel-homestay-darjeeling-sikkim",
    title:
      "How Darjeeling & Sikkim Homestays Can Get Direct Bookings Without OTA Commissions",
    metaTitle:
      "How Homestays in Darjeeling & Sikkim Get Direct Bookings | AuraKode",
    description:
      "Stop losing 20% to OTAs. Learn how hotels, resorts, and homestays in Darjeeling, Kalimpong, and Sikkim can drive direct WhatsApp and online bookings.",
    eyebrow: "HOSPITALITY GROWTH",
    readTime: "6 min read",
    publishedOn: "2026-12-01",
    summary:
      "Actionable strategies for North Bengal and Sikkim property owners to protect their brand name on Google, build fast mobile booking sites, and eliminate heavy commission fees.",
    intro:
      "Tourism in Darjeeling, Kalimpong, Gangtok, and Dooars is booming. Yet, local property owners often hand over 15% to 25% of every room booking to Online Travel Agencies (OTAs) like Agoda, MakeMyTrip, and Booking.com—even when guests search for the property name directly on Google. Here is how you can capture those direct bookings instead.",
    sections: [
      {
        heading: "1. Protect Your Brand Name on Google",
        content:
          "When guests search for your homestay name on Google, OTAs frequently buy ads on your brand keyword to intercept your traffic. Having an optimized Google Business Profile and an official direct website ensures you own your brand search results.",
      },
      {
        heading: "2. Build for Hill Mobile Networks",
        content:
          "Travellers searching for mountain views or room availability while travelling along NH-10 or arriving at Bagdogra Airport need instant answers. Heavy video sliders and slow image galleries cause visitors to bounce. Ultra-fast WebP photo galleries and clean room descriptions fix this.",
      },
      {
        heading: "3. Implement Prefilled WhatsApp Booking Flows",
        content:
          "Many Indian travellers prefer messaging on WhatsApp over filling out complex multi-step booking forms. Adding room-specific prefilled WhatsApp enquiry buttons ('Checking availability for Kanchenjunga View Room') creates immediate friction-free conversations.",
      },
      {
        heading: "4. Highlight Local Transit & Practical Details",
        content:
          "Guests always want to know drive times from NJP and Bagdogra, parking availability, room heating, and meal options. Answering these questions upfront on dedicated landing pages builds instant trust and drives direct enquiries.",
      },
    ],
    ctaTitle: "Protect your room margins with a direct booking site.",
    ctaDescription:
      "Let's build a lightning-fast official website for your hotel, resort, or homestay in Darjeeling, Sikkim, or North Bengal.",
    ctaHref: "/services/hotel-homestay-website-darjeeling-sikkim",
    ctaLabel: "View hospitality web services",
  },
  {
    slug: "google-business-profile-checklist-north-bengal",
    title:
      "Google Business Profile Checklist for Local Businesses in North Bengal",
    metaTitle:
      "Google Business Profile Optimization Checklist (North Bengal) | AuraKode",
    description:
      "Use this local SEO checklist to improve your Google Business Profile in Siliguri, Darjeeling, Jalpaiguri, and North Bengal.",
    eyebrow: "LOCAL SEO GUIDE",
    readTime: "5 min read",
    publishedOn: "2026-12-01",
    updatedOn: "2026-12-06",
    summary:
      "Check business eligibility, ownership, categories, hours, photos, and how your Google profile connects to your website.",
    intro:
      "Search Google Maps for your name and phone number before creating a listing. If your business already has a profile, claim it or request access. Keep the business owner in control of the account and use Google’s verification instructions for the options available to that profile.",
    sections: [
      {
        heading: "1. Choose Primary & Secondary Categories Correctly",
        content:
          "Choose the most specific category that describes your main business. Add secondary categories when they describe services you actually provide. Use the real business name and follow Google’s address and service-area rules.",
      },
      {
        heading: "2. Check Your Details and Website",
        content:
          "Use a plain description of what you do and the areas you serve. Check your phone number, regular and holiday hours, and the website link. If the profile serves one location, link to the page where a customer can confirm the location and take the next step.",
      },
      {
        heading: "3. Upload Real Work & Behind-the-Scenes Photos",
        content:
          "Use recent, accurate photos so customers know what to expect. A shop can show the storefront and popular products. A service business can use approved work photos that illustrate what it delivers.",
      },
      {
        heading: "4. Systematize Client Reviews",
        content:
          "Share your review link with customers and invite them to describe their own experience. Reply professionally, and check profile interactions such as calls, directions and website clicks alongside the enquiries your team recorded.",
      },
    ],
    sources: [{ label: "Google Business Profile: guidelines for representing your business", href: "https://support.google.com/business/answer/3038177" }],
    ctaTitle: "Need help optimizing your local search presence?",
    ctaDescription:
      "We help businesses across Siliguri and India align their Google Business Profile and website for maximum local visibility.",
    ctaHref: "/services/seo-siliguri",
    ctaLabel: "Explore local SEO services",
  },
  {
    slug: "b2b-spare-parts-catalog-websites-india",
    title:
      "B2B Spare Parts & Product Catalog Websites: How Industrial Suppliers Get More Enquiries",
    metaTitle:
      "B2B Spare Parts Catalog Website Development in India | AuraKode",
    description:
      "Learn how Indian parts dealers and industrial suppliers can build a searchable B2B catalogue with part numbers and product-specific enquiries.",
    eyebrow: "B2B E-COMMERCE",
    readTime: "7 min read",
    publishedOn: "2026-12-01",
    summary:
      "Discover how searchable part-number databases, structured category filters, and context-rich enquiry workflows transform static industrial websites into 24/7 sales engines.",
    intro:
      "Industrial suppliers and heavy equipment spare parts dealers (like our work with ConEquiparts and Online Parts) often rely on bulky printed catalogs or messy PDF brochures sent over WhatsApp. In 2026, B2B procurement managers and mechanics search Google by part number or machine model. Here is how industrial businesses build digital catalogs that capture those high-value enquiries.",
    sections: [
      {
        heading: "1. Move Beyond Generic Contact Forms",
        content:
          "Procurement buyers hate starting from a blank contact form. A searchable B2B catalog allows them to find the exact component, view specifications, and submit a quote request that automatically carries the product context straight to your sales team.",
      },
      {
        heading: "2. Match Real Buyer Search Habits (Part Numbers & Models)",
        content:
          "Mechanics and purchasing agents type exact part numbers or equipment models (e.g., JCB backhoe parts, earthmoving pins) into Google. Structuring each part as an individual indexable web page captures high-intent organic search traffic.",
      },
      {
        heading: "3. Equip Your Sales Team With an Admin Dashboard",
        content:
          "A great B2B catalog doesn't just help buyers—it helps your internal team. Connecting inquiries to a clean admin panel ensures enquiries are tracked, categorized, and followed up without WhatsApp chat clutter.",
      },
    ],
    ctaTitle: "Looking to digitize your industrial product catalog?",
    ctaDescription:
      "Let's engineer a fast, searchable B2B website and admin system tailored to your inventory.",
    ctaHref: b2bCataloguePath,
    ctaLabel: "Explore B2B catalogue development",
  },
];

export const guides: Guide[] = [...originalGuides, ...additionalGuides, ...marketingGuides].map((guide) => {
  const words = [guide.title, guide.summary, guide.intro, ...guide.sections.flatMap((section) => [section.heading, section.content])].join(" ").trim().split(/\s+/).length;
  return { ...guide, readTime: `${Math.max(1, Math.ceil(words / 200))} min read` };
});

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
