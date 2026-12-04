export type TeamCategory = "engineering" | "design" | "growth" | "delivery";

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  category: TeamCategory;
  experience: string;
  specialty: string;
  fullBio: string;
  highlights: string[];
  tags: string[];
  initials: string;
  accent: string;
  photo?: string; // Drop in "/team/name.jpg" later — fits automatically
}

export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    index: "01",
    name: "Amalendu Pandey",
    role: "Founder & Lead Solutions Architect",
    department: "LEADERSHIP & ARCHITECTURE",
    category: "engineering",
    experience: "Lead Architect",
    specialty:
      "Leads technical architecture, Next.js web platforms, custom business software, and search-ready engineering for clients across Siliguri, North Bengal, and India.",
    fullBio:
      "Full-stack engineer across the Next.js/TypeScript and .NET ecosystems. Architects high-speed websites, B2B catalogs, financial automation tools, and technical SEO foundations built for real business enquiries.",
    highlights: [
      "Full-stack architecture in Next.js, TypeScript & .NET Core",
      "Self-managed Ubuntu VPS, Nginx & SSL production deployments",
      "Organic-first technical SEO & Core Web Vitals optimization",
    ],
    tags: ["Next.js", ".NET Core", "Business Systems", "Technical SEO"],
    initials: "AP",
    accent: "#6cf5e8",
  },
  {
    id: "member-2",
    index: "02",
    name: "Tausifa Faizi",
    role: "Brand & Content Strategist",
    department: "STRATEGY",
    category: "design",
    experience: "Brand & Content",
    specialty:
      "Shapes brand positioning, website messaging, and content systems that turn cold visitors into qualified leads.",
    fullBio:
      "Leads brand voice, conversion copywriting, and multi-channel content strategy at AuraKode. Helps local Siliguri and pan-India businesses articulate clear value propositions that build immediate trust.",
    highlights: [
      "Conversion-focused website & landing page copywriting",
      "Social media content calendars & brand storytelling",
      "Messaging alignment between SEO intent and buyer psychology",
    ],
    tags: ["Brand Voice", "Copywriting", "Content Strategy"],
    initials: "TF",
    accent: "#c5b6f9",
  },
  {
    id: "member-3",
    index: "03",
    name: "Bhaskar Biswas",
    role: "Senior UI/UX Designer",
    department: "DESIGN",
    category: "design",
    experience: "UI/UX & Identity",
    specialty:
      "Crafts visual identities, responsive web layouts, and high-converting storefront interfaces.",
    fullBio:
      "Designs cohesive visual systems—from logos and typography scales to interactive e-commerce layouts—ensuring every AuraKode build looks distinctive and converts cleanly on mobile.",
    highlights: [
      "Design systems, wireframes & responsive Figma prototypes",
      "Logo systems & complete brand identity guidelines",
      "Mobile-first storefront and lead-funnel UX",
    ],
    tags: ["UI/UX", "Brand Identity", "Design Systems"],
    initials: "BB",
    accent: "#8fdbf8",
  },
  {
    id: "member-4",
    index: "04",
    name: "Abhishek Roy",
    role: "Frontend Engineer",
    department: "ENGINEERING",
    category: "engineering",
    experience: "Frontend & Speed",
    specialty:
      "Builds fast, accessible React and Next.js interfaces tuned for mobile speed and Core Web Vitals.",
    fullBio:
      "Specializes in turning clean designs into zero-bloat Next.js and React components with smooth micro-interactions, accessible semantics, and sub-second page renders.",
    highlights: [
      "Next.js App Router, React & TypeScript UI engineering",
      "Lighthouse performance & 4G mobile responsiveness tuning",
      "Semantic HTML & WCAG keyboard accessibility",
    ],
    tags: ["React", "Next.js", "Performance"],
    initials: "AR",
    accent: "#6cf5e8",
  },
  {
    id: "member-5",
    index: "05",
    name: "Masif Ali",
    role: "Backend & Systems Engineer",
    department: "SYSTEMS",
    category: "engineering",
    experience: "APIs & Databases",
    specialty:
      "Engineers APIs, e-commerce catalogs, databases, and custom internal billing or workflow tools.",
    fullBio:
      "Architects reliable relational schemas, REST APIs, authentication flows, and custom admin dashboards powering B2B catalogs, online stores, and internal operational software.",
    highlights: [
      "PostgreSQL, MSSQL, MongoDB & Prisma ORM architecture",
      "UPI/Razorpay checkout & order-tracking backend flows",
      "Role-based admin panels & reporting pipelines",
    ],
    tags: ["APIs", "Databases", "Custom Systems"],
    initials: "MA",
    accent: "#7dd3fc",
  },
  {
    id: "member-6",
    index: "06",
    name: "Sandeep Malakar",
    role: "Technical SEO Specialist",
    department: "GROWTH & SEO",
    category: "growth",
    experience: "Organic Growth",
    specialty:
      "Drives organic Google rankings, structured schema, and Google Business Profile visibility without paid ads.",
    fullBio:
      "Maps local and regional search demand across Siliguri, Darjeeling, Sikkim, and India—aligning service silos, structured JSON-LD schema, and Google Search Console signals for compounding traffic.",
    highlights: [
      "Hyperlocal Siliguri & North Bengal keyword architecture",
      "Google Business Profile & local pack optimization",
      "Technical crawl audits, schema & Search Console reporting",
    ],
    tags: ["Local SEO", "Technical SEO", "Analytics"],
    initials: "SM",
    accent: "#34d399",
  },
  {
    id: "member-7",
    index: "07",
    name: "Abhinav Dutta",
    role: "Project & Client Coordinator",
    department: "DELIVERY",
    category: "delivery",
    experience: "Delivery & QA",
    specialty:
      "Manages milestone planning, QA reviews, and smooth launch handovers from Siliguri to remote clients.",
    fullBio:
      "Keeps projects transparent and on schedule—coordinating discovery briefs, sprint sign-offs, cross-device QA checks, and clean post-launch handover documentation.",
    highlights: [
      "Clear milestone scoping & weekly client updates",
      "Cross-browser & mobile pre-launch QA verification",
      "Smooth client onboarding & post-launch training",
    ],
    tags: ["Milestones", "QA & Launch", "Client Ops"],
    initials: "AD",
    accent: "#fbbf24",
  },
];

export const founderTabs = [
  {
    id: "vision",
    label: "Vision & Mission",
    paragraphs: [
      "Siliguri is the commercial gateway to North Bengal, Sikkim, and the Northeast—yet most local businesses are still stuck with slow, generic templates that fail to rank or convert on Google.",
      "We started AuraKode to bridge that gap: bringing clean Next.js and .NET software engineering, cohesive brand identity, and organic-first technical SEO under one transparent Siliguri studio.",
    ],
    kpis: [
      { value: "100%", label: "Custom Coded Architecture" },
      { value: "< 1.1s", label: "Mobile Speed Standard" },
      { value: "Organic", label: "SEO Built Into Code" },
    ],
  },
  {
    id: "engineering",
    label: "Engineering Approach",
    paragraphs: [
      "Most agencies split branding, web development, and SEO across disconnected freelancers—producing websites that look passable but score poorly on Core Web Vitals and never bring leads.",
      "Every AuraKode build starts with buyer search intent, clean URL and schema architecture, type-safe codebases, and hardened Linux VPS deployment so you own a fast digital asset long-term.",
    ],
    kpis: [
      { value: "Next.js", label: "Modern SSR Frontend" },
      { value: ".NET / SQL", label: "Enterprise Systems" },
      { value: "VPS + SSL", label: "Direct Production Ops" },
    ],
  },
  {
    id: "message",
    label: "Message to Clients",
    paragraphs: [
      '"You don\'t need inflated agency retainers or bloated monthly ad spends just to get steady enquiries. Start with a fast, search-ready foundation that represents your business honestly."',
      "Whether you need a high-converting website, a B2B spare-parts catalog, a direct-booking homestay site, or custom internal software, you talk directly with the engineers building your system.",
    ],
    kpis: [
      { value: "Direct", label: "Builder Communication" },
      { value: "Fixed", label: "Milestone Transparency" },
      { value: "Pan-India", label: "Siliguri & Remote Support" },
    ],
  },
];

export interface StudioTourItem {
  id: string;
  tabTitle: string;
  tabSub: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image?: { src: string; alt: string };
  specs: { label: string; value: string }[];
  bullets: string[];
}

export const studioTourItems: StudioTourItem[] = [
  {
    id: "engineering-lab",
    tabTitle: "Full-Stack Engineering Desk",
    tabSub: "Next.js, TypeScript, .NET Core & clean Git architecture.",
    badge: "CODE & ARCHITECTURE",
    title: "High-Speed Web & Software Engineering",
    subtitle: "Siliguri Studio · Modern SSR & API Systems",
    description:
      "We write maintainable, type-safe code instead of stacking fragile page-builder plugins. Every website and custom web app is structured for fast mobile loading and effortless future expansion.",
    image: {
      src: "/ui-visuals/hero-architecture.jpg",
      alt: "Layered glass architectural forms with a curved blue light trail",
    },
    specs: [
      { label: "Frontend", value: "Next.js 15 SSR" },
      { label: "Backend", value: "Node.js / .NET" },
      { label: "Database", value: "PostgreSQL / SQL" },
      { label: "Ownership", value: "100% Client Code" },
    ],
    bullets: [
      "Modular component & isolated data architecture",
      "Zero third-party theme lock-in or bloated scripts",
      "Strict TypeScript & Git version control workflow",
    ],
  },
  {
    id: "brand-desk",
    tabTitle: "Brand & UI/UX Design Studio",
    tabSub: "Visual identity, typography, glassmorphic UI & messaging.",
    badge: "BRAND & INTERFACE",
    title: "Cohesive Brand Identity & Conversion UX",
    subtitle: "Logo Systems · Copywriting · Mobile-First Layouts",
    description:
      "Design at AuraKode isn't decoration—it guides buyers cleanly toward WhatsApp, phone, or quote enquiries while making your brand stand out immediately from local competitors.",
    image: {
      src: "/ui-visuals/hero-identity.jpg",
      alt: "Translucent blue panels arranged in intersecting geometric forms",
    },
    specs: [
      { label: "Design Tool", value: "Figma Systems" },
      { label: "Visuals", value: "SVG & WebP/AVIF" },
      { label: "UX Focus", value: "Mobile-First" },
      { label: "Copy", value: "Buyer-Intent Led" },
    ],
    bullets: [
      "Custom logos, color systems & brand voice guidelines",
      "Clear above-the-fold messaging & trust signals",
      "Consistent aesthetics across web, print & Instagram",
    ],
  },
  {
    id: "seo-warroom",
    tabTitle: "Organic SEO & Local Search Hub",
    tabSub: "Siliguri, Darjeeling, Sikkim & pan-India ranking systems.",
    badge: "ORGANIC GROWTH",
    title: "Technical SEO & Hyperlocal Search Engine",
    subtitle: "JSON-LD Schema · Local Pack · Search Console",
    description:
      "Instead of renting traffic forever through ads, we build dedicated service and location silos, structured schema, and clean crawl paths that compound organic Google visibility month after month.",
    specs: [
      { label: "Structured Data", value: "Rich JSON-LD" },
      { label: "Core Web Vitals", value: "95–100 Target" },
      { label: "Local Reach", value: "North Bengal +" },
      { label: "Tracking", value: "GSC & GTM Sync" },
    ],
    bullets: [
      "Service + city landing pages mapped to buyer keywords",
      "Google Business Profile alignment & local authority",
      "Clean sitemaps, canonicals & zero crawl errors",
    ],
  },
  {
    id: "systems-ops",
    tabTitle: "B2B Catalogs & Custom Systems",
    tabSub: "Spare-parts portals, CRMs, billing & direct-booking engines.",
    badge: "BUSINESS AUTOMATION",
    title: "Custom Operational Software & Storefronts",
    subtitle: "E-Commerce · Dealer Portals · Workflow Tools",
    description:
      "From searchable heavy-equipment spare parts portals like ConEquiparts to UPI/Razorpay online stores and internal dashboards, we build practical tools shaped around how your team actually works.",
    specs: [
      { label: "Payments", value: "UPI / Razorpay" },
      { label: "Access", value: "Role-Based RBAC" },
      { label: "Search", value: "Instant Filters" },
      { label: "Handover", value: "Admin Training" },
    ],
    bullets: [
      "Custom admin panels for inventory, orders & enquiries",
      "Direct-booking hospitality websites with zero OTA fees",
      "Automated WhatsApp & email lead routing",
    ],
  },
  {
    id: "vps-ops",
    tabTitle: "Linux VPS & Deployment Pipeline",
    tabSub: "Ubuntu, PM2, Nginx reverse proxy & automated TLS 1.3.",
    badge: "PRODUCTION OPS",
    title: "Hardened Hosting, Speed & Reliability",
    subtitle: "Ubuntu VPS · Nginx HTTP/2 · Certbot SSL",
    description:
      "We deploy directly on clean Linux VPS or modern cloud setups with Nginx caching, PM2 clustering, automated SSL renewals, and direct engineer support—never sluggish oversold shared hosting.",
    specs: [
      { label: "Server OS", value: "Ubuntu LTS" },
      { label: "Proxy", value: "Nginx HTTP/2" },
      { label: "Security", value: "TLS 1.3 Auto-SSL" },
      { label: "Support", value: "Direct Engineers" },
    ],
    bullets: [
      "Zero-downtime PM2 reloads & clean release rollbacks",
      "Automated backups & hardened security headers",
      "Local Siliguri consultations + remote pan-India care",
    ],
  },
];

export const studioAmenities = [
  { label: "Clean Git Repos", sub: "Full ownership" },
  { label: "Next.js & .NET", sub: "Dual-stack depth" },
  { label: "Organic SEO Core", sub: "Zero ad lock-in" },
  { label: "Mobile 4G Tuned", sub: "Sub-second load" },
  { label: "Direct Engineers", sub: "No middlemen" },
  { label: "Siliguri & Remote", sub: "India & global" },
];

export const cultureValues = [
  {
    index: "01",
    title: "Engineering Over Templates",
    detail:
      "We refuse to hand clients sluggish, cookie-cutter themes. Clean code wins on speed, security, and Google rankings.",
  },
  {
    index: "02",
    title: "Enquiry-Focused Execution",
    detail:
      "Every layout block, headline, and schema tag exists to turn search impressions into real phone calls and WhatsApp leads.",
  },
  {
    index: "03",
    title: "North Bengal Roots, Global Bar",
    detail:
      "Proudly built in Siliguri—delivering the same architectural rigor expected by national and international clients.",
  },
  {
    index: "04",
    title: "Radical Scope Clarity",
    detail:
      "Fixed milestones, honest timelines, and plain-English explanations before development starts—zero surprise invoices.",
  },
];

export const openRoles = [
  {
    dept: "Engineering",
    type: "Project / Full-Time · Siliguri / Hybrid",
    title: "Next.js & TypeScript Developer",
    summary:
      "Build responsive App Router interfaces, clean CSS/Tailwind components, and API integrations with a sharp eye for performance.",
  },
  {
    dept: "Growth & SEO",
    type: "Part-Time / Full-Time · Siliguri",
    title: "Local SEO & Content Associate",
    summary:
      "Work on keyword research, Google Business Profile optimization, local landing copy, and Search Console performance tracking.",
  },
  {
    dept: "Design",
    type: "Freelance / Collaborator · Remote / Siliguri",
    title: "UI/UX & Brand Visual Designer",
    summary:
      "Craft logos, Figma layouts, social reels, and clean visual assets for growing North Bengal and D2C Indian brands.",
  },
];
