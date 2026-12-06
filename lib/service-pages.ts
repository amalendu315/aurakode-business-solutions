import { digitalMarketingSlug, marketingServicePages, paidAdsSlug, socialMediaSlug } from "./marketing-services";

export type ServicePage = {
  slug: string;
  name: string;
  summary: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  intro: string;
  image: string;
  imageAlt: string;
  problems: string[];
  approach: { title: string; copy: string }[];
  deliverables: string[];
  result: string;
  proof: { title: string; copy: string; href?: string; label?: string };
  faqs: { question: string; answer: string }[];
  whatsapp: string;
  relatedSlugs?: string[];
};

export const b2bCatalogueSlug = "b2b-product-catalogue-development";
export const b2bCataloguePath = `/services/${b2bCatalogueSlug}`;

export const servicePages: ServicePage[] = [
  {
    slug: "website-design-siliguri",
    relatedSlugs: ["seo-siliguri", "branding-siliguri", "ecommerce-website-siliguri", digitalMarketingSlug],
    name: "Website design & development",
    summary: "Build or redesign a fast business website that explains what you offer and makes it easy for customers to enquire.",
    title: "Website design and development in Siliguri.",
    metaTitle: "Web Development Company in Siliguri | AuraKode",
    description:
      "AuraKode is a website development company in Siliguri building fast business sites, online stores, and B2B catalogues across India.",
    eyebrow: "WEBSITE DESIGN & DEVELOPMENT",
    intro:
      "AuraKode is a website design company in Siliguri. We build mobile-friendly Next.js websites, online stores, and business tools for companies in Siliguri, North Bengal, and across India. Each site gives buyers a clear way to get in touch or enquire.",
    image: "/ui-visuals/digital-systems.jpg",
    imageAlt:
      "Illustration of a desktop analytics dashboard connected to a phone and stacked software layers",
    problems: [
      "Your current website looks outdated, loads slowly on mobile, or fails to show up on Google in Siliguri.",
      "Visitors land on your site but leave without understanding your services, pricing context, or how to enquire.",
      "Generic templates break easily and cannot handle custom product catalogs, bookings, or payment flows.",
      "Your public website and internal team workflows are disconnected, forcing manual follow-ups on spreadsheets.",
    ],
    approach: [
      {
        title: "Map buyer intent & scope",
        copy: "We identify what your customers search on Google, the proof they need to trust you, and the exact pages or custom features required.",
      },
      {
        title: "Design & engineer in Next.js",
        copy: "We craft a responsive, conversion-focused layout and build it with clean Next.js code tuned for Core Web Vitals and search crawlability.",
      },
      {
        title: "Integrate, test & launch",
        copy: "We connect WhatsApp enquiries, catalogs, admin panels, or APIs, verify technical SEO and mobile speed, and hand over a production-ready system.",
      },
    ],
    deliverables: [
      "Custom Next.js business websites & landing pages",
      "E-commerce storefronts & B2B product catalogs",
      "Custom web apps, admin panels & internal dashboards",
      "WhatsApp, form, payment & API integrations",
      "Mobile-first UI, Core Web Vitals & technical SEO setup",
      "Direct booking sites for hotels, homestays & travel agencies",
    ],
    result:
      "You get a fast, search-ready website you fully own—engineered to generate enquiries without relying on bloated templates. Scope, timeline, and pricing are agreed upfront in writing.",
    proof: {
      title: "ConEquiparts — B2B Catalog & Enquiry System",
      copy: "See how we built a searchable heavy-equipment spare parts catalog and context-rich enquiry platform backed by a custom admin panel.",
      href: "/projects/conequiparts",
    },
    faqs: [
      {
        question: "How much does a business website cost in Siliguri?",
        answer:
          "Pricing depends on page count, custom design needs, e-commerce or catalog features, and backend integrations. We review your requirement first and share a clear fixed-scope quote with milestone payments before starting.",
      },
      {
        question: "How long does it take to build and launch a website?",
        answer:
          "Most focused business websites launch within 2 to 4 weeks. Larger e-commerce storefronts, B2B catalogs, or custom web applications are delivered in reviewable milestone stages so you see live progress early.",
      },
      {
        question: "Can you redesign or speed up our existing website?",
        answer:
          "Yes. We audit what is already working on your current site and recommend whether a targeted structural and SEO upgrade is enough or a clean Next.js rebuild will give better speed and rankings.",
      },
      {
        question:
          "Will the website be SEO-friendly and mobile-ready from day one?",
        answer:
          "Yes. Every build ships with mobile-first layouts, clean URL structure, proper canonical tags, structured JSON-LD schema, XML sitemaps, and fast image optimization so Google can index and rank it cleanly.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss a website or custom web app project.",
  },
  {
    slug: "branding-siliguri",
    relatedSlugs: ["website-design-siliguri", socialMediaSlug, digitalMarketingSlug, "ecommerce-website-siliguri"],
    name: "Brand identity & logo design",
    summary: "Define how your business looks and sounds with a logo system, typography, colour palette, and brand guidelines.",
    title: "Brand identity & logo design agency in Siliguri.",
    metaTitle: "Branding & Logo Design Agency in Siliguri | AuraKode",
    description:
      "AuraKode creates logos, visual identities, and brand guidelines for startups and businesses in Siliguri and across India.",
    eyebrow: "BRAND STRATEGY & IDENTITY",
    intro:
      "When your logo, website, packaging, and social media look disconnected, customers hesitate to trust your business. AuraKode builds cohesive brand positioning, visual identities, and usable design systems for ambitious brands in Siliguri and across India.",
    image: "/ui-visuals/identity-worktable.jpg",
    imageAlt:
      "Typography samples, paper stocks, and embossed stationery on a design worktable",
    problems: [
      "Your business has outgrown its early logo and looks less established than competitors charging higher prices.",
      "Your website, Instagram feed, brochures, and sales decks all use inconsistent colors, fonts, and messaging.",
      "Potential customers cannot immediately tell what makes your product or service different.",
      "You have a logo file, but no clear typography, color rules, or templates your team can apply consistently.",
    ],
    approach: [
      {
        title: "Clarify brand positioning",
        copy: "We study your market in Siliguri or pan-India, audit competitors, and define the core message and tone your brand should lead with.",
      },
      {
        title: "Craft the visual identity",
        copy: "We design your logo system, color palette, typography, and graphic language—testing them across real digital and print touchpoints.",
      },
      {
        title: "Deliver a usable brand kit",
        copy: "You receive clean vector source files, brand guidelines, and ready-to-use social and web templates so your team stays consistent.",
      },
    ],
    deliverables: [
      "Brand positioning, tagline & core messaging",
      "Primary logo, icon mark & responsive logo lockups",
      "Color system, typography & visual direction",
      "Brand guidelines PDF & print/web export kit",
      "Social media templates & launch campaign visuals",
      "Website UI direction aligned with your brand",
    ],
    result:
      "You walk away with a distinctive, professional identity and practical brand toolkit that works seamlessly across your website, social channels, and offline material.",
    proof: {
      title: "Shift.Store — Editorial Brand & Storefront",
      copy: "Explore how a cohesive visual direction, typography, and calm storefront aesthetic come together in our live home-and-lifestyle build.",
      href: "/projects/shift-store",
    },
    faqs: [
      {
        question: "Do we need a complete rebrand or just a logo refresh?",
        answer:
          "Not every business needs to start from scratch. We review your existing recognition and assets first—sometimes refining your typography, colors, and messaging delivers a huge upgrade without losing brand equity.",
      },
      {
        question:
          "What file formats do we receive after a logo and branding project?",
        answer:
          "You receive full ownership of production-ready vector files (SVG, PDF, EPS), high-resolution PNGs for web and dark/light backgrounds, font pairings, hex/CMYK color codes, and a clear brand usage guide.",
      },
      {
        question:
          "Can you design our brand identity and build the website together?",
        answer:
          "Yes. Combining branding with our Siliguri website development service ensures your messaging, visuals, and user experience feel unified from day one—or we can phase them separately.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss logo design and branding for my business.",
  },
  {
    slug: "seo-siliguri",
    relatedSlugs: ["website-design-siliguri", digitalMarketingSlug, "ecommerce-website-siliguri", paidAdsSlug],
    name: "Technical & local SEO",
    summary: "Help customers find you through Google Search and Maps by improving your site structure, service pages, and local visibility.",
    title: "Technical & local SEO services in Siliguri",
    metaTitle: "Local SEO & Google Business Profile in Siliguri | AuraKode",
    description:
      "Build the organic side of your digital marketing in Siliguri with technical SEO, clearer service pages, and Google Business Profile support.",
    eyebrow: "SEARCH VISIBILITY & ORGANIC SEO",
    intro:
      "AuraKode helps businesses in Siliguri and across India improve how customers find them in Google Search, Maps, and Bing. We review your pages, crawl and indexing issues, and Google Business Profile, then set priorities based on the enquiries you want.",
    image: "/ui-visuals/growth-path.jpg",
    imageAlt:
      "Glowing points connected along a winding path, illustrating organic search growth",
    problems: [
      "Your website only ranks when someone searches your exact brand name—and is invisible for actual service keywords.",
      "Technical issues like duplicate URLs, missing canonicals, slow mobile speeds, or weak schema hold your pages back.",
      "Your site has generic copy instead of dedicated pages targeting what Siliguri and Indian buyers actually search.",
      "Your Google Business Profile and website do not reinforce each other, causing competitors to win Google Maps clicks.",
    ],
    approach: [
      {
        title: "Technical & indexation audit",
        copy: "We fix crawlability, canonical host redirects, Core Web Vitals, sitemap structure, JSON-LD schema, and Search Console errors first.",
      },
      {
        title: "Keyword & service-page architecture",
        copy: "We map real commercial buyer keywords to dedicated service pages, headings, internal links, and FAQs engineered to convert search traffic.",
      },
      {
        title: "Local SEO & Search Console growth",
        copy: "We align your Google Business Profile and local listings, then review search impressions, clicks, and enquiries to decide what to improve next.",
      },
    ],
    deliverables: [
      "Full technical SEO & Core Web Vitals audit",
      "Local keyword research for Siliguri, North Bengal & India",
      "On-page SEO, heading hierarchy & internal linking",
      "Structured data suited to your business and page content",
      "Google Business Profile & Google Maps optimization",
      "Google Search Console and Bing Webmaster Tools setup and reporting",
    ],
    result:
      "You get a clean, fast, properly structured website built to capture high-intent organic searches over time. We focus on sustainable, white-hat Google guidelines—never risky shortcuts or fake promises.",
    proof: {
      title: "Online Parts — Search-Intent Catalog Architecture",
      copy: "See how structuring pages around exact buyer search terms (part numbers and machine models) connects organic discovery directly to qualified enquiries.",
      href: "/projects/online-parts",
    },
    faqs: [
      {
        question:
          "Can my business rank on Google in Siliguri without running Google Ads?",
        answer:
          "Yes. Local businesses can appear in unpaid search and Maps results. We work on accurate business information, useful service pages, and crawlability, then track the searches and enquiries those changes generate.",
      },
      {
        question: "How long does organic SEO take to show results?",
        answer:
          "Crawl, indexing, and ranking changes happen on different schedules. We review index coverage first, then track non-brand impressions, clicks, and enquiries against your baseline. Timing depends on the site, competition, and search demand.",
      },
      {
        question: "Can any SEO agency guarantee a #1 Google ranking?",
        answer:
          "Rankings vary with the search, location, competition, and other factors. We agree on the technical work and reporting in advance so you can see what changed and how the site is performing.",
      },
      {
        question:
          "Do you also optimize Google Business Profile for Google Maps?",
        answer:
          "Yes. For eligible businesses, we help with categories, service areas, profile details, and the website link. We also help you read profile insights for calls, directions, and website clicks.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss organic SEO and Google ranking for my business.",
  },
  {
    slug: "ecommerce-website-siliguri",
    relatedSlugs: ["custom-software-west-bengal", "seo-siliguri", "branding-siliguri", paidAdsSlug],
    name: "E-commerce development",
    summary: "Sell online with a custom storefront, searchable products, UPI or card checkout, and tools to manage orders.",
    title: "Custom e-commerce website development in Siliguri.",
    metaTitle: "E-Commerce Website Development Company in Siliguri | AuraKode",
    description:
      "Get a custom e-commerce website in Siliguri with UPI checkout, product filters, order tracking, and a dashboard to manage your store.",
    eyebrow: "E-COMMERCE DEVELOPMENT",
    intro:
      "Slow, plugin-heavy online stores lose Indian mobile shoppers before checkout. AuraKode builds fast, custom e-commerce storefronts and B2B online catalogs for retailers, wholesalers, tea brands, and D2C businesses in Siliguri, West Bengal, and across India.",
    image: "/client-work/shiftstore-interior.webp",
    imageAlt:
      "Living room with a rattan sideboard, lounge chair, and indoor plants, from Shift.Store",
    problems: [
      "Your products are stuck on Instagram DMs or WhatsApp broadcasts with no searchable catalog or checkout.",
      "Existing Shopify or WooCommerce themes feel slow on 4G mobile networks and eat into margins with monthly app fees.",
      "Shoppers abandon carts because of forced account signups, clunky mobile filters, or confusing delivery updates.",
      "Managing inventory, orders, and product updates across spreadsheets wastes hours every week.",
    ],
    approach: [
      {
        title: "Structure catalog & buyer flow",
        copy: "We organize categories, search, filters, and product pages around how your customers actually browse and compare items on mobile.",
      },
      {
        title: "Engineer fast checkout & payments",
        copy: "We build a clean Next.js storefront with guest checkout, UPI/Razorpay or COD options, and automated order confirmation flows.",
      },
      {
        title: "Connect merchant dashboard & SEO",
        copy: "We set up your admin panel for inventory and order tracking alongside product-level SEO so your catalog ranks organically on Google.",
      },
    ],
    deliverables: [
      "Custom Next.js e-commerce storefront (mobile-first)",
      "Product search, category filters & high-speed image galleries",
      "Guest checkout with Razorpay, UPI, card & COD support",
      "Private customer order tracking & WhatsApp order alerts",
      "Dedicated merchant admin panel for stock, pricing & orders",
      "Product & category SEO architecture for organic Google traffic",
    ],
    result:
      "You get a fast online store you fully own—without heavy monthly plugin lock-in—engineered to turn mobile visitors into paid orders across Siliguri, West Bengal, and pan-India.",
    proof: {
      title: "Shift.Store — Custom Home & Lifestyle Storefront",
      copy: "Explore how we paired an editorial shopping interface with instant search, guest checkout, private order tracking, and a dedicated merchant workspace.",
      href: "/projects/shift-store",
    },
    faqs: [
      {
        question: "How much does an e-commerce website cost in Siliguri?",
        answer:
          "Cost depends on catalog size, payment and shipping integrations, and custom admin features. After a quick scope call, we provide a transparent fixed quote and milestone schedule before starting.",
      },
      {
        question:
          "Can customers pay via UPI, cards, and Cash on Delivery (COD)?",
        answer:
          "Yes. We integrate Indian payment gateways like Razorpay (UPI, cards, net banking) alongside configurable COD rules and WhatsApp order notifications.",
      },
      {
        question: "Will I be able to add products and update prices myself?",
        answer:
          "Yes. Every e-commerce build includes a clean merchant workspace where your team can add products, upload photos, update stock, and manage order statuses without touching code.",
      },
      {
        question: "Why choose a custom Next.js store over a generic template?",
        answer:
          "Custom Next.js storefronts load significantly faster on Indian mobile connections, give you complete design freedom, avoid recurring plugin bloat, and rank cleaner on Google.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss building an e-commerce website for my business.",
  },
  {
    slug: "custom-software-west-bengal",
    relatedSlugs: [b2bCatalogueSlug, "ecommerce-website-siliguri", "website-design-siliguri"],
    name: "Custom business software",
    summary: "Replace manual work with software built around your team, from B2B catalogs and inventory trackers to internal dashboards.",
    title: "Custom business software & web apps in Siliguri & West Bengal.",
    metaTitle:
      "Custom Software & Web Apps in Siliguri | AuraKode",
    description:
      "AuraKode builds custom software, B2B catalogues, inventory trackers, and internal dashboards for businesses in West Bengal and across India.",
    eyebrow: "CUSTOM BUSINESS SOFTWARE",
    intro:
      "Off-the-shelf software forces your team to bend around rigid menus—or fall back to messy Excel sheets. AuraKode designs and engineers tailored web applications, B2B portals, and internal business systems built around how your company actually operates.",
    image: "/client-work/conequiparts-hero.webp",
    imageAlt:
      "Earthmoving machinery loading rock in a quarry, from the ConEquiparts case study",
    problems: [
      "Your team still tracks orders, enquiries, stock, or daily cashbooks across disconnected Excel files and WhatsApp chats.",
      "Off-the-shelf SaaS tools charge per user every month while missing the exact reports or workflows your business needs.",
      "Distributors, dealers, or B2B buyers have no self-serve portal to search part numbers, check catalogs, or submit structured quotes.",
      "Manual data entry between billing, inventory, and client follow-ups causes costly errors and delays.",
    ],
    approach: [
      {
        title: "Audit current workflows",
        copy: "We map out how your team handles enquiries, billing, inventory, or approvals today and pinpoint where automation saves the most time.",
      },
      {
        title: "Architect scalable data & UI",
        copy: "We design a clean database schema, role-based access controls, and fast web dashboards your staff can learn in minutes.",
      },
      {
        title: "Ship in testable milestones",
        copy: "We build, deploy, and refine each module in live staging releases—followed by team onboarding and clean handover.",
      },
    ],
    deliverables: [
      "Custom web applications & internal admin portals",
      "B2B spare-parts catalogs & dealer enquiry platforms",
      "Cashbook, billing, payment reconciliation & audit dashboards",
      "Custom CRM, lead tracking & approval workflow tools",
      "REST API integrations, reporting exports & role-based access",
      "Secure cloud/VPS deployment with SSL & automated backups",
    ],
    result:
      "You get reliable software tailored 100% to your operations—with zero per-seat SaaS lock-in—helping your team move faster with fewer manual errors.",
    proof: {
      title: "ConEquiparts — B2B Parts Catalog & Admin System",
      copy: "See how we engineered a searchable industrial parts catalog connected to a structured enquiry workflow and backend management dashboard.",
      href: "/projects/conequiparts",
    },
    faqs: [
      {
        question: "What kind of custom software does AuraKode build?",
        answer:
          "We build B2B product and spare-parts portals, custom CRMs, cashbook and payment reconciliation tools, inventory dashboards, client approval portals, and API-connected web applications.",
      },
      {
        question: "Do we pay recurring per-user license fees?",
        answer:
          "No. Unlike SaaS subscriptions that charge per employee every month, you own the custom software we build for you—you only pay for standard hosting and any optional future upgrades.",
      },
      {
        question: "Can you build software for businesses outside Siliguri?",
        answer:
          "Yes. While we are based in Siliguri, we build and deploy custom software for businesses across West Bengal (Kolkata, Jalpaiguri, Durgapur, Asansol), North-East India, and pan-India.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss custom business software or a web app for my team.",
  },
  {
    slug: "hotel-homestay-website-darjeeling-sikkim",
    relatedSlugs: ["seo-siliguri", socialMediaSlug, paidAdsSlug, "website-design-siliguri"],
    name: "Hotel, homestay & travel websites",
    summary: "Showcase rooms, amenities, or trips and give guests a clear way to enquire or book directly.",
    title:
      "Direct booking websites for hotels & homestays in Darjeeling & Sikkim.",
    metaTitle:
      "Hotel & Homestay Web Design in Darjeeling & Sikkim | AuraKode",
    description:
      "AuraKode builds direct-booking websites for hotels, homestays, resorts, and travel businesses in Darjeeling, Kalimpong, and Sikkim.",
    eyebrow: "HOSPITALITY & TRAVEL WEBSITES",
    intro:
      "Paying 15% to 25% commission to OTAs on every repeat or Google-found guest eats straight into your room margins. AuraKode builds fast, mobile-first hotel, homestay, and tour operator websites engineered to convert travellers into direct WhatsApp and online bookings.",
    image: "/ui-visuals/hero-architecture.jpg",
    imageAlt:
      "Translucent architectural forms with a curved blue light trail",
    problems: [
      "You rely entirely on MakeMyTrip, Agoda, or Airbnb and lose heavy commissions even when guests search your property name directly on Google.",
      "Your current website loads heavy unoptimized photos that stall on 4G connections along NH-10, Bagdogra Airport, or hill routes.",
      "Guests keep calling for basic details—room views, NJP/Bagdogra drive time, parking, heaters, or meal plans—because the site lacks clarity.",
      "Your Google Business Profile has great photos, but no official website to capture direct room enquiries.",
    ],
    approach: [
      {
        title: "Showcase rooms & hill clarity",
        copy: "We structure dedicated room tiers, compressed WebP galleries, and practical transit info (NJP, Bagdogra, parking, amenities) that answer guest questions upfront.",
      },
      {
        title: "Build frictionless direct enquiry",
        copy: "We connect instant prefilled WhatsApp room enquiry buttons, tap-to-call, and optional Razorpay advance-booking links so guests book directly in seconds.",
      },
      {
        title: "Optimize local tourism SEO",
        copy: "We pair clean hospitality schema with Google Business Profile alignment so travellers searching for Darjeeling, Kalimpong, Gangtok, or Dooars stays find your official site.",
      },
    ],
    deliverables: [
      "Ultra-fast Next.js hotel, resort or homestay website",
      "Dedicated room showcase pages with lightweight WebP galleries",
      "Room-specific prefilled WhatsApp & direct call booking flows",
      "Optional advance payment gateway (Razorpay / UPI) integration",
      "Tour itinerary & cab package pages for travel agencies",
      "Local hospitality SEO & Google Maps / Business Profile alignment",
    ],
    result:
      "You get a fast, trustworthy official website that protects your brand name on Google and turns travellers into direct, zero-commission bookings all season.",
    proof: {
      title: "Fast mobile architecture built for North Bengal",
      copy: "See how our engineering approach powers instant-loading product and service experiences across India without heavy WordPress bloat.",
      href: "/services/website-design-siliguri",
    },
    faqs: [
      {
        question:
          "Will the website load fast on hill mobile networks in Darjeeling and Sikkim?",
        answer:
          "Yes. We build lightweight Next.js pages with compressed WebP images instead of bloated video sliders, ensuring room galleries load cleanly even on patchy 4G connections.",
      },
      {
        question:
          "Can guests book rooms directly via WhatsApp or pay an advance online?",
        answer:
          "Yes. We can set up room-specific prefilled WhatsApp booking buttons (for example, 'Checking availability for the Kanchenjunga View Room'), direct enquiry forms, or Razorpay/UPI advance payment links.",
      },
      {
        question:
          "Can you also build websites for travel agencies and cab operators in Siliguri & Gangtok?",
        answer:
          "Yes. We build structured tour-package websites, Sikkim/Darjeeling circuit itinerary pages, and cab booking enquiry portals designed to rank for regional travel searches.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I would like to discuss a direct booking website for my hotel, homestay, or travel business.",
  },
  {
    slug: b2bCatalogueSlug,
    name: "B2B product catalogue development",
    summary: "Turn product sheets and PDF catalogues into a searchable website that captures item-specific quote requests.",
    title: "B2B product catalogue website development in India",
    metaTitle: "B2B Product Catalogue Website Development in India",
    description: "Get a searchable B2B catalogue website with product specs and quote requests for manufacturers and distributors across India.",
    eyebrow: "B2B CATALOGUE DEVELOPMENT",
    intro: "Give buyers a website where they can find the right product, check its specs, and request a quote. Built for manufacturers, distributors, and spare-parts suppliers across India.",
    image: "/ui-visuals/b2b-catalogue-glass.webp",
    imageAlt: "3D illustration of industrial components displayed on translucent product cards",
    problems: [
      "Buyers have to call to check a part number, specification, or compatible model.",
      "Different versions of the same PDF or spreadsheet are still in circulation.",
      "Quote requests arrive without enough detail for your sales team to respond.",
    ],
    approach: [
      { title: "Map your product data", copy: "Review a sample of your catalogue and decide which fields, categories, and identifiers buyers need." },
      { title: "Build and test the buyer flow", copy: "Check how buyers find a part, verify its details, and submit an enquiry on desktop and mobile." },
      { title: "Import, launch, and hand over", copy: "Import the agreed catalogue, check enquiry delivery, and show your team how to update listings." },
    ],
    deliverables: [
      "Find products by part number, name, model, or category, with filters based on your product data.",
      "Give each product a dedicated page for specifications, images, and optional datasheets.",
      "Carry the selected product and part number into the quote form so sales can respond with context.",
      "Manage catalogue updates from an admin panel, with public product pages structured for search engines.",
    ],
    result: "Start with a product sheet, PDF catalogue, or existing website. We’ll agree on the import scope and show you how buyers will search and enquire before launch.",
    proof: {
      title: "ConEquiparts",
      copy: "A searchable earthmoving spare-parts catalogue with dedicated part pages, product-specific enquiries, and an admin panel for sales follow-up.",
      href: "/projects/conequiparts",
    },
    faqs: [
      { question: "Can you import our existing catalogue?", answer: "Yes. We review a sample Excel or CSV file to check the fields and data quality. If your source is a PDF or printed catalogue, we scope any extraction, cleanup, and image matching separately." },
      { question: "Can customers request quotes without seeing prices?", answer: "Yes. Public pages can show specifications and a quote request without listing prices. The enquiry can carry the selected part number, requested quantity, and buyer details." },
      { question: "What affects the cost of a B2B catalogue website?", answer: "The main factors are product count, the quality of the source data, search and filter requirements, and whether you need dealer access or integrations. We use a sample of your catalogue to prepare a written scope and quote." },
      { question: "Can you build this for a business outside West Bengal?", answer: "Yes. AuraKode is based in Siliguri and works remotely with businesses across India. We can review sample data, walk through the site, and hand it over via video calls." },
    ],
    whatsapp: "Hi AuraKode, I’d like a quote for a B2B product catalogue website for my business.",
  },
  ...marketingServicePages,
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
