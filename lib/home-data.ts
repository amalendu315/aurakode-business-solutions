import { digitalMarketingPath, paidAdsPath, socialMediaPath } from "./marketing-services";

export interface StackLayer {
  id: "all" | "web" | "seo" | "systems";
  label: string;
  tag: string;
  title: string;
  metric: string;
  nodes: string[];
}

export const heroStackLayers: StackLayer[] = [
  {
    id: "all",
    label: "All Layers",
    tag: "FULL-STACK ECOSYSTEM",
    title: "Connected Digital Architecture",
    metric: "LCP < 1.1s · SSR Edge · Local Schema Active",
    nodes: ["Siliguri HQ", "North Bengal", "Pan-India", "Global Edge"],
  },
  {
    id: "web",
    label: "Web & UX",
    tag: "NEXT.JS + GLASS UI",
    title: "High-Conversion Frontend",
    metric: "99+ Performance · Mobile-First · Zero Bloat",
    nodes: ["App Router", "WebP/AVIF", "Core Web Vitals", "WhatsApp CTA"],
  },
  {
    id: "seo",
    label: "SEO Grid",
    tag: "ORGANIC VISIBILITY",
    title: "Hyperlocal Search Authority",
    metric: "Siliguri · Darjeeling · Gangtok · Kolkata",
    nodes: ["JSON-LD Schema", "Service Silos", "GMB Sync", "Search Intent"],
  },
  {
    id: "systems",
    label: "Systems",
    tag: "CUSTOM SOFTWARE",
    title: "B2B & Automation Engine",
    metric: "API Ready · Role-Based Access · VPS Hosted",
    nodes: ["Next.js / .NET", "SQL / Prisma", "UPI / Razorpay", "Nginx SSL"],
  },
];

export const flagshipServices = [
  {
    eyebrow: "WEB DESIGN · SILIGURI",
    title: "Websites & E-Commerce",
    summary:
      "Fast Next.js websites and UPI/Razorpay online stores engineered to convert local searches into enquiries.",
    bullets: [
      "Mobile-first layouts and page speed testing",
      "Custom catalog filters & direct WhatsApp leads",
      "Clean code—no heavy WordPress plugin bloat",
    ],
    href: "/services/website-design-siliguri",
    cta: "Explore web design",
    previewType: "speed" as const,
  },
  {
    eyebrow: "CUSTOM SOFTWARE · WEST BENGAL",
    title: "Business Systems & CRMs",
    summary:
      "B2B spare-parts catalogs, billing dashboards, inventory trackers, and internal workflow apps built to fit.",
    bullets: [
      "MERN, Next.js & .NET Core enterprise stacks",
      "Role-based admin panels & automated reports",
      "Built around your real team operations",
    ],
    href: "/services/custom-software-west-bengal",
    cta: "Explore custom software",
    previewType: "code" as const,
  },
  {
    eyebrow: "ORGANIC SEO · NO MANDATORY ADS",
    title: "SEO & Google Ranking",
    summary:
      "Technical SEO, useful service pages, and Google Business Profile improvements for businesses across North Bengal.",
    bullets: [
      "Keyword architecture mapped to buyer intent",
      "Google Business Profile & local pack alignment",
      "Compounding traffic without burning ad budgets",
    ],
    href: "/services/seo-siliguri",
    cta: "Explore SEO services",
    previewType: "seo" as const,
  },
];

export const specializedServices = [
  {
    eyebrow: "MARKETING · SILIGURI",
    title: "Digital Marketing Services",
    summary: "Local SEO, Google Business Profile, content strategy, and campaign reporting.",
    href: digitalMarketingPath,
    cta: "Explore digital marketing",
  },
  {
    eyebrow: "INSTAGRAM & FACEBOOK",
    title: "Social Media Marketing",
    summary: "Content calendars, branded posts, reels, publishing, and monthly reporting.",
    href: socialMediaPath,
    cta: "Explore social media packages",
  },
  {
    eyebrow: "PAID CAMPAIGNS",
    title: "Meta & Google Ads",
    summary: "Facebook, Instagram, and Google Search campaigns with separate fees and media budgets.",
    href: paidAdsPath,
    cta: "Explore paid ads management",
  },
  {
    eyebrow: "BRANDING · SILIGURI",
    title: "Brand & Logo Design",
    summary:
      "Logo systems, typography, and positioning for Siliguri & India brands.",
    href: "/services/branding-siliguri",
    cta: "Branding Siliguri",
  },
  {
    eyebrow: "ONLINE STORES · INDIA",
    title: "E-Commerce Stores",
    summary:
      "Fast storefronts with Razorpay/UPI checkout, search filters & order tracking.",
    href: "/services/ecommerce-website-siliguri",
    cta: "E-commerce Siliguri",
  },
  {
    eyebrow: "DARJEELING & SIKKIM",
    title: "Hotel & Homestay Sites",
    summary:
      "Direct-booking hospitality websites designed to cut 18–25% OTA commissions.",
    href: "/services/hotel-homestay-website-darjeeling-sikkim",
    cta: "Hospitality websites",
  },
];

export const trustStats = [
  { value: "< 1.2s", label: "Target Page Load Speed" },
  { value: "100%", label: "Custom Coded Architecture" },
  { value: "6+", label: "Core North Bengal Verticals" },
  { value: "Direct", label: "Engineer-Led Delivery" },
];

export const growthPillars = [
  {
    tag: "01 · LOCAL INTENT",
    title: "Capture Ready-to-Buy Searches",
    summary:
      "Rank when buyers in Siliguri, Darjeeling, or Gangtok actively search for your exact service—not random passive scrolls.",
  },
  {
    tag: "02 · SPEED & TRUST",
    title: "Outperform Slow Templates",
    summary:
      "We keep pages lean and test how they load on slower mobile connections.",
  },
  {
    tag: "03 · DIRECT LEADS",
    title: "Frictionless WhatsApp & Call Flow",
    summary:
      "Every page funnels visitors straight to WhatsApp, phone, or structured enquiry briefs without confusing forms.",
  },
  {
    tag: "04 · SCALABLE STACK",
    title: "Start Small, Expand Seamlessly",
    summary:
      "Start with a website built around your services and add e-commerce, CRM dashboards, or booking as you grow.",
  },
];

export const localIndustries = [
  {
    title: "Hotels, Homestays & Tours",
    summary:
      "Direct room enquiries, itinerary showcases, and local SEO for Darjeeling, Kalimpong, Sikkim & Dooars.",
  },
  {
    title: "B2B Distributors & Spare Parts",
    summary:
      "Searchable part-number catalogs, dealer quote carts, and bulk inquiry flows across East India.",
  },
  {
    title: "Retail & D2C E-Commerce",
    summary:
      "Mobile-fast storefronts with UPI/Razorpay payments, inventory sync, and WhatsApp order updates.",
  },
  {
    title: "Real Estate & Developers",
    summary:
      "Project microsites, floor-plan galleries, and hyperlocal Siliguri buyer lead funnels.",
  },
  {
    title: "Clinics, Diagnostics & Education",
    summary:
      "Trust-focused portals with appointment booking, doctor/course profiles, and local map authority.",
  },
  {
    title: "Cafes, Restaurants & Local Brands",
    summary:
      "Visual identity, fast menus, table/order routing, and Google Maps visibility.",
  },
];

export interface EstimatorIndustry {
  id: string;
  label: string;
  avgOrderValue: number; // INR
  conversionRate: number; // percentage
  organicMultiplier: number; // 12-month growth factor
}

export const estimatorIndustries: EstimatorIndustry[] = [
  {
    id: "service",
    label: "Local Service / Agency",
    avgOrderValue: 18000,
    conversionRate: 3.4,
    organicMultiplier: 3.1,
  },
  {
    id: "hospitality",
    label: "Hotel / Homestay / Travel",
    avgOrderValue: 8500,
    conversionRate: 4.2,
    organicMultiplier: 3.6,
  },
  {
    id: "ecommerce",
    label: "E-Commerce / Retail Store",
    avgOrderValue: 2800,
    conversionRate: 2.6,
    organicMultiplier: 3.8,
  },
  {
    id: "b2b",
    label: "B2B / Parts / Wholesale",
    avgOrderValue: 45000,
    conversionRate: 2.2,
    organicMultiplier: 2.9,
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Search & Goal Audit",
    detail:
      "We map what your customers actually search in Siliguri and India, review competitors, and isolate quick wins.",
  },
  {
    step: "02",
    title: "Scope & UX Architecture",
    detail:
      "Clear page hierarchy, wireframes, and fixed milestone timelines before a single line of code is billed.",
  },
  {
    step: "03",
    title: "Full-Stack Engineering",
    detail:
      "Built in Next.js, TypeScript, or .NET with responsive glassmorphic UI and clean modular data structures.",
  },
  {
    step: "04",
    title: "Technical SEO & Speed QA",
    detail:
      "Schema markup, sitemap indexing, Open Graph previews, image compression, and Core Web Vitals testing.",
  },
  {
    step: "05",
    title: "VPS Deployment & Growth",
    detail:
      "Production launch with Nginx, Certbot SSL, Google Search Console tracking, and ongoing organic iteration.",
  },
];

export const techStackItems = [
  "Next.js",
  "TypeScript",
  "React",
  ".NET Core",
  "Node.js",
  "PostgreSQL",
  "MSSQL",
  "Prisma ORM",
  "Ubuntu VPS",
  "Nginx + SSL",
  "Razorpay / UPI",
  "Technical SEO",
];

export const infraFeatures = [
  {
    title: "Self-Managed Ubuntu & Nginx",
    detail:
      "Direct reverse-proxy tuning, PM2 process clustering, and zero shared-hosting slowdowns.",
  },
  {
    title: "Automated SSL & Security",
    detail:
      "TLS 1.3 encryption, hardened headers, and strict form/API validation out of the box.",
  },
  {
    title: "Server-Rendered SEO Core",
    detail:
      "Service and location content is readable in the initial HTML so search engines can crawl it.",
  },
  {
    title: "Siliguri-Based Direct Support",
    detail:
      "Speak directly with the engineers who wrote your codebase—no ticket queues or middlemen.",
  },
];
