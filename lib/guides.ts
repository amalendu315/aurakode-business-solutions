import { additionalGuides } from "./guides-additional";

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  readTime: string;
  sources?: { label: string; href: string }[];
  related?: { label: string; href: string }[];
  date: string;
  summary: string;
  intro: string;
  sections: { heading: string; content: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHref: string;
  ctaLabel: string;
};

const originalGuides: Guide[] = [
  {
    slug: "website-design-cost-siliguri-2026",
    title:
      "How Much Does a Business Website Cost in Siliguri & West Bengal? (2026 Price Guide)",
    metaTitle:
      "Website Design Cost in Siliguri & West Bengal (2026 Guide) | AuraKode",
    description:
      "A transparent breakdown of website design pricing, custom Next.js development costs, e-commerce stores, and ongoing maintenance for businesses in Siliguri and India.",
    eyebrow: "PRICING & BUDGET GUIDE",
    readTime: "6 min read",
    date: "1 December 2026",
    summary:
      "Understand what business websites, e-commerce stores, and custom web apps actually cost in Siliguri, what factors influence pricing, and how to avoid hidden agency fees.",
    intro:
      "When business owners in Siliguri, Darjeeling, or Kolkata ask us, 'How much does a website cost?', the honest answer is: it depends on whether you are buying a generic template that requires constant plugin patching or investing in a custom Next.js platform built to generate leads. Here is a realistic breakdown of pricing, deliverables, and what to watch out for.",
    sections: [
      {
        heading: "1. The Three Tiers of Web Development Pricing",
        content:
          "Generally, web design projects fall into three categories: Freelance WordPress templates (₹15,000 to ₹35,000) which often suffer from slow mobile speeds and security bloat; Custom Business Websites & Landing Pages (₹35,000 to ₹90,000) built with high-performance Next.js code tailored to your brand; and Custom E-Commerce & B2B Web Apps (₹90,000+) featuring product catalogs, database integrations, UPI/Razorpay checkout, and admin dashboards.",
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
      "Tell us what you want to build or improve. We review your requirements and share transparent deliverables and milestone pricing before work begins.",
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
      "A step-by-step organic SEO playbook for local businesses in Siliguri, North Bengal, and West Bengal to earn top Google rankings and free leads without paying per click.",
    eyebrow: "ORGANIC SEO PLAYBOOK",
    readTime: "7 min read",
    date: "1 December 2026",
    summary:
      "Paid ads stop the moment your budget pauses. Discover how technical SEO, search-intent service pages, and Google Business Profile optimization build lasting organic visibility.",
    intro:
      "If your business website only appears on Google when someone types your exact company name, you are missing out on thousands of potential customers searching for your services every month. Paid Google Ads are great for quick testing, but relying on them permanently drains your margins. Here is how local businesses in Siliguri build sustainable organic search traffic.",
    sections: [
      {
        heading: "1. Stop Relying on a Single Homepage",
        content:
          "Google ranks specific pages, not entire websites. If your site only has a homepage listing all your services in one paragraph, you cannot rank for specific buyer searches like 'e-commerce website development Siliguri' or 'spare parts catalog design'. You need dedicated service pages for each core offering.",
      },
      {
        heading: "2. Fix Technical Foundations & Core Web Vitals",
        content:
          "Google prioritizes fast, mobile-friendly websites. Heavy WordPress themes loaded with plugins often fail mobile speed tests. Clean Next.js architecture, fast image compression (WebP), proper canonical tags, and structured JSON-LD schema ensure search bots can crawl and index your site without friction.",
      },
      {
        heading: "3. Optimize Your Google Business Profile for Google Maps",
        content:
          "For local searches in Siliguri, Darjeeling, and Gangtok, the Google Maps 3-pack appears above standard organic results. Claim and verify your Google Business Profile, select accurate categories ('Website Designer', 'Software Company'), upload real work photos, and gather consistent client reviews mentioning your specific services.",
      },
      {
        heading: "4. Answer Real Customer Objections in FAQs",
        content:
          "Modern search engines reward topical depth. Adding structured FAQ sections answering local pricing, timelines, and scope questions captures long-tail search queries and earns valuable FAQ rich results directly on Google search pages.",
      },
    ],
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
      "Compare Next.js and WordPress for business websites in India. Learn why modern companies choose Next.js for lightning-fast mobile speeds, bulletproof security, and superior SEO.",
    eyebrow: "TECHNICAL ARCHITECTURE",
    readTime: "8 min read",
    date: "1 December 2026",
    summary:
      "An engineering comparison of Next.js and WordPress covering mobile loading speeds on Indian networks, security vulnerabilities, maintenance headaches, and Google rankings.",
    intro:
      "For over two decades, WordPress has been the default choice for building business websites. However, as web standards evolve and Indian mobile users demand instant loading speeds across 4G and 5G networks, traditional CMS platforms often fall short. Here is why forward-thinking businesses are switching to custom Next.js web applications.",
    sections: [
      {
        heading: "1. The Mobile Speed Problem with WordPress",
        content:
          "WordPress relies on server-side PHP execution and dozens of third-party plugins for forms, caching, security, and SEO. On Indian mobile connections, this plugin bloat frequently causes slow Time to First Byte (TTFB) and layout shifts, hurting your Core Web Vitals scores and Google rankings.",
      },
      {
        heading: "2. Why Next.js Wins on Performance & SEO",
        content:
          "Next.js (built on React) pre-renders pages into lightning-fast static HTML or serves them instantly via edge caching. Because there is no heavy database querying on every page view, pages load almost instantly on mobile devices, giving your site an immediate edge in Google search rankings.",
      },
      {
        heading: "3. Security & Maintenance Headaches",
        content:
          "WordPress sites require constant weekly plugin and core updates to prevent malicious hacking and malware injections. Next.js eliminates database-injection vulnerabilities and complex plugin update cycles, resulting in a robust, maintenance-free production build.",
      },
      {
        heading: "4. When Is WordPress Still Useful?",
        content:
          "WordPress remains viable for heavy content-publishing blogs or large editorial magazines with multi-author workflows. But for business websites, e-commerce storefronts, B2B catalogs, and custom web apps where conversion speed and SEO matter most, Next.js is vastly superior.",
      },
    ],
    ctaTitle: "Experience the speed of a custom Next.js build.",
    ctaDescription:
      "See how our high-performance web architecture gives your business an unfair advantage on mobile search.",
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
    date: "1 December 2026",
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
      "A complete local SEO checklist to optimize your Google Business Profile and Google Maps rankings in Siliguri, Darjeeling, Jalpaiguri, and surrounding areas.",
    eyebrow: "LOCAL SEO GUIDE",
    readTime: "5 min read",
    date: "1 December 2026",
    summary:
      "Step-by-step instructions to verify your Google Business Profile, select the right local categories, upload geotagged work photos, and collect high-converting client reviews.",
    intro:
      "For local service businesses in Siliguri, Jalpaiguri, and North Bengal—whether you run a software agency, design studio, medical clinic, or hardware store—your Google Business Profile (formerly Google My Business) is often your most valuable digital asset. Here is how to ensure your profile dominates local Google Maps searches.",
    sections: [
      {
        heading: "1. Choose Primary & Secondary Categories Correctly",
        content:
          "Your primary category is the single strongest ranking signal on Google Maps. If you are a web design agency, select 'Website Designer' as primary, and add 'Software Company' or 'Graphic Designer' as secondary categories rather than vague labels.",
      },
      {
        heading: "2. Write a Keyword-Rich Business Description",
        content:
          "Incorporate your city and core services naturally into your 750-character business description (e.g., 'Siliguri-based web development, custom software, and SEO studio serving North Bengal and India').",
      },
      {
        heading: "3. Upload Real Work & Behind-the-Scenes Photos",
        content:
          "Profiles with active photo updates get significantly more direction requests and website clicks. Regularly upload project screenshots, team worktables, and completed deliverables.",
      },
      {
        heading: "4. Systematize Client Reviews",
        content:
          "Reviews with text carry immense weight. Whenever you complete a successful project, send your clients a direct review link and kindly ask them to mention the specific service you provided ('built our e-commerce store', 'optimized our SEO').",
      },
    ],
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
      "Learn how industrial suppliers, earthmoving spare parts dealers, and hardware distributors in India build searchable B2B product catalogs that generate qualified sales leads.",
    eyebrow: "B2B E-COMMERCE",
    readTime: "7 min read",
    date: "1 December 2026",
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
    ctaHref: "/services/custom-software-west-bengal",
    ctaLabel: "Explore custom B2B software",
  },
];

export const guides: Guide[] = [...originalGuides, ...additionalGuides].map((guide) => {
  const words = [guide.title, guide.summary, guide.intro, ...guide.sections.flatMap((section) => [section.heading, section.content])].join(" ").trim().split(/\s+/).length;
  return { ...guide, readTime: `${Math.max(1, Math.ceil(words / 200))} min read` };
});

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
