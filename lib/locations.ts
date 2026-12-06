import { digitalMarketingPath, paidAdsPath, socialMediaPath } from "./marketing-services";

export type LocationPage = {
  slug: string;
  region: string;
  eyebrow: string;
  metaTitle: string;
  description: string;
  headline: string;
  intro: string;
  localContextTitle: string;
  localContextCopy: string;
  localAreas: string[];
  industries: { title: string; copy: string }[];
  recommendedServices: { label: string; href: string; note: string }[];
  faqs: { question: string; answer: string }[];
  whatsapp: string;
};

export const locationPages: LocationPage[] = [
  {
    slug: "darjeeling-kalimpong",
    region: "Darjeeling & Kalimpong",
    eyebrow: "NORTH BENGAL HILLS · SERVICE AREA",
    metaTitle: "Website Design & SEO for Darjeeling & Kalimpong Businesses",
    description:
      "AuraKode builds direct-booking websites, tea brand stores, and local SEO for businesses in Darjeeling, Kalimpong, and Kurseong.",
    headline: "Websites & local SEO built for Darjeeling & Kalimpong.",
    intro:
      "From homestays in Charkhole and Lolegaon to boutique hotels on Mall Road and specialty tea exporters, businesses in the Darjeeling hills need lightweight websites that load cleanly on hill 4G networks and bring in direct enquiries without heavy OTA commissions.",
    localContextTitle: "Built for hill connectivity & seasonal search demand.",
    localContextCopy:
      "Travellers planning trips from Kolkata, Delhi, or abroad search months ahead on mobile. Heavy WordPress themes with unoptimized sliders stall along NH-10 and hill routes. Operating from nearby Siliguri, AuraKode builds fast Next.js sites and local Google Business Profiles tailored for North Bengal hospitality, tea, and travel businesses.",
    localAreas: [
      "Darjeeling",
      "Kalimpong",
      "Kurseong",
      "Mirik",
      "Lolegaon & Lava",
      "Pedong",
      "Sonada",
    ],
    industries: [
      {
        title: "Hotels, Resorts & Homestays",
        copy: "Commission-free direct booking websites with room galleries, NJP/Bagdogra route clarity, and prefilled WhatsApp availability buttons.",
      },
      {
        title: "Darjeeling Tea & Local D2C Brands",
        copy: "Custom Next.js e-commerce storefronts with UPI/Razorpay checkout so estates and boutique sellers ship directly across India.",
      },
      {
        title: "Tour Operators & Cab Services",
        copy: "Structured circuit itinerary pages (Darjeeling–Kalimpong–Sikkim) engineered to rank for traveller searches before peak season.",
      },
    ],
    recommendedServices: [
      {
        label: "Hotel & Homestay Direct Booking Websites",
        href: "/services/hotel-homestay-website-darjeeling-sikkim",
        note: "Cut OTA commissions with fast direct room enquiries.",
      },
      {
        label: "E-Commerce Website Development",
        href: "/services/ecommerce-website-siliguri",
        note: "Sell Darjeeling tea, crafts, and local goods across India.",
      },
      {
        label: "Local SEO & Google Maps Ranking",
        href: "/services/seo-siliguri",
        note: "Capture high-intent traveller searches organically.",
      },
      {
        label: "Social media for hospitality and retail",
        href: socialMediaPath,
        note: "Plan property tours, guest FAQs, and seasonal offers using photos and clips from your team.",
      },
    ],
    faqs: [
      {
        question: "Do you have a physical office in Darjeeling or Kalimpong?",
        answer:
          "Our studio is based in Siliguri, West Bengal, right at the foothills. We serve Darjeeling, Kalimpong, Kurseong, and Mirik remotely via WhatsApp and calls—with in-person meetings in Siliguri whenever convenient.",
      },
      {
        question:
          "Can you help our homestay rank on Google Maps and get direct bookings?",
        answer:
          "Yes. We align your Google Business Profile with a fast official website featuring dedicated room details and direct WhatsApp booking links, helping you convert guests who search your property or area directly.",
      },
      {
        question:
          "How fast will our website load on patchy hill mobile networks?",
        answer:
          "We build with Next.js and compressed WebP images instead of bloated page builders, keeping page sizes lean so guests can browse rooms and tap to book smoothly on 4G.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I run a business in Darjeeling/Kalimpong and would like to discuss a website or SEO.",
  },
  {
    slug: "gangtok-sikkim",
    region: "Gangtok & Sikkim",
    eyebrow: "SIKKIM · SERVICE AREA",
    metaTitle: "Website Design, Travel Portals & SEO for Gangtok & Sikkim",
    description:
      "AuraKode builds travel websites, direct-booking hotel sites, online stores, and organic SEO for businesses in Gangtok and across Sikkim.",
    headline: "Fast websites & organic SEO for Gangtok & Sikkim.",
    intro:
      "Sikkim’s hospitality, travel, and retail businesses compete heavily for online travellers searching from across India. AuraKode partners with Gangtok and Sikkim brands from our Siliguri base to engineer high-speed websites that rank organically and convert enquiries directly.",
    localContextTitle:
      "Turning seasonal Sikkim searches into year-round leads.",
    localContextCopy:
      "Tourists searching for Gangtok hotels, North Sikkim packages, or Bagdogra-to-Gangtok cabs usually compare 4 to 5 websites on their phones in under two minutes. Clear itinerary pages, transparent enquiry paths, and strong technical SEO help Sikkim businesses win direct bookings without burning ad budgets every season.",
    localAreas: [
      "Gangtok",
      "Pelling",
      "Namchi",
      "Lachung & Lachen",
      "Ravangla",
      "Rangpo",
      "Zuluk",
    ],
    industries: [
      {
        title: "Sikkim Travel Agencies & DMC Portals",
        copy: "Search-optimized itinerary pages for Gangtok, Nathula, Pelling, and North Sikkim circuits with instant quote and WhatsApp flows.",
      },
      {
        title: "Boutique Hotels, Cafes & Resorts",
        copy: "Editorial brand identities and direct-booking websites that protect your brand name on Google and boost repeat guest bookings.",
      },
      {
        title: "Local Retail & Specialty Products",
        copy: "Mobile-first e-commerce storefronts with pan-India payment gateways and order tracking for Sikkim-based merchants.",
      },
    ],
    recommendedServices: [
      {
        label: "Hotel & Homestay Direct Booking Websites",
        href: "/services/hotel-homestay-website-darjeeling-sikkim",
        note: "Built for Sikkim resorts, homestays, and tour operators.",
      },
      {
        label: "Website Design & Business Systems",
        href: "/services/website-design-siliguri",
        note: "Fast Next.js company sites and custom booking portals.",
      },
      {
        label: "Technical & Local SEO Services",
        href: "/services/seo-siliguri",
        note: "Help travellers discover your business and check trip details.",
      },
      {
        label: "Digital marketing for travel businesses",
        href: digitalMarketingPath,
        note: "Plan content around itineraries and travel dates, then track which channels generate booking enquiries.",
      },
    ],
    faqs: [
      {
        question: "How does AuraKode work with clients in Gangtok and Sikkim?",
        answer:
          "We operate from Siliguri and handle the entire process—discovery, design previews, staging links, and launch—seamlessly over WhatsApp, calls, and screen-share reviews.",
      },
      {
        question:
          "Can you build a Sikkim tour package website with custom itineraries?",
        answer:
          "Yes. We structure individual circuit pages (East, West, and North Sikkim) with clear day-by-day layouts, FAQs, and prefilled WhatsApp quote buttons so each route can rank independently on Google.",
      },
      {
        question:
          "Do you integrate UPI and Razorpay for advance booking payments?",
        answer:
          "Yes. We can connect Razorpay or UPI advance payment links so hotels and tour operators can confirm bookings smoothly online.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I am reaching out from Gangtok/Sikkim to discuss a website or SEO project.",
  },
  {
    slug: "kolkata-west-bengal",
    region: "Kolkata & South Bengal",
    eyebrow: "WEST BENGAL · REMOTE ENGINEERING",
    metaTitle: "Next.js Web Development, Custom Software & SEO for Kolkata",
    description:
      "AuraKode builds Next.js websites, B2B catalogues, custom software, and technical SEO for businesses in Kolkata, Howrah, and West Bengal.",
    headline: "Next.js engineering, B2B catalogs & SEO for Kolkata.",
    intro:
      "Growing B2B suppliers, D2C startups, and established enterprises in Kolkata and South Bengal need more than a brochure site. AuraKode delivers fast Next.js web platforms, custom internal software, and technical SEO—with direct engineer-led execution from our West Bengal studio.",
    localContextTitle: "Agency-grade engineering without metro agency bloat.",
    localContextCopy:
      "Many Kolkata businesses get stuck paying steep retainers for slow WordPress sites or disconnected freelancers. From our Siliguri headquarters, we work directly with founders and operations teams across Kolkata, Salt Lake, New Town, Howrah, and Durgapur to ship clean full-stack systems on fixed milestones.",
    localAreas: [
      "Kolkata",
      "Salt Lake & New Town",
      "Howrah",
      "Durgapur",
      "Asansol",
      "Hooghly",
      "Burdwan",
    ],
    industries: [
      {
        title: "B2B Distributors & Industrial Suppliers",
        copy: "Searchable product and spare-parts catalogs (like ConEquiparts and Online Parts) connected directly to structured sales enquiries.",
      },
      {
        title: "D2C & Lifestyle E-Commerce Brands",
        copy: "Custom Next.js online stores with guest checkout, Razorpay/UPI, private order tracking, and merchant dashboards.",
      },
      {
        title: "SMEs Needing Custom Internal Software",
        copy: "Tailored billing/cashbook web apps, CRMs, approval workflows, and reporting dashboards that replace error-prone spreadsheets.",
      },
    ],
    recommendedServices: [
      {
        label: "Custom Business Software & Web Apps",
        href: "/services/custom-software-west-bengal",
        note: "B2B portals, CRMs, billing tools, and admin dashboards.",
      },
      {
        label: "Custom E-Commerce Storefronts",
        href: "/services/ecommerce-website-siliguri",
        note: "High-speed online stores without monthly plugin lock-in.",
      },
      {
        label: "Technical SEO & Google Ranking",
        href: "/services/seo-siliguri",
        note: "Fix crawlability, Core Web Vitals, and organic visibility.",
      },
      {
        label: "Google Search & Meta Ads",
        href: paidAdsPath,
        note: "Set a campaign budget for a product launch or service offer, with tracking and reporting.",
      },
    ],
    faqs: [
      {
        question: "Why hire a Siliguri-based studio for a Kolkata business?",
        answer:
          "You work directly with the engineers and designers building your product—same timezone, same West Bengal business context, cleaner Next.js architecture, and transparent fixed-milestone pricing without big-agency overhead.",
      },
      {
        question:
          "Can you migrate our slow WordPress or WooCommerce site to Next.js without losing SEO?",
        answer:
          "Yes. We map every existing URL with proper 301 redirects, preserve or improve metadata and structured schema, and dramatically upgrade Core Web Vitals so your search visibility improves after migration.",
      },
      {
        question: "Do you build custom B2B portals and admin panels?",
        answer:
          "Yes. Our live work includes searchable industrial spare-parts catalogs and custom e-commerce merchant workspaces built for real daily operations.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I am contacting from Kolkata/West Bengal regarding a web development, software, or SEO project.",
  },
  {
    slug: "jalpaiguri-cooch-behar",
    region: "Jalpaiguri, Dooars & Cooch Behar",
    eyebrow: "NORTH BENGAL PLAINS · SERVICE AREA",
    metaTitle:
      "Web Design & Local SEO in Jalpaiguri and Cooch Behar",
    description:
      "AuraKode builds business websites, online stores, resort booking sites, and local SEO for Jalpaiguri, Dooars, and Cooch Behar.",
    headline:
      "Business websites & local SEO for Jalpaiguri, Dooars & Cooch Behar.",
    intro:
      "AuraKode works from Siliguri with traders, clinics, resorts, and schools across Jalpaiguri, Dooars, and Cooch Behar. We build websites that make your services, delivery coverage, or booking details easy to find and act on.",
    localContextTitle:
      "Help nearby customers make a decision before they call.",
    localContextCopy:
      "A Dooars resort can publish room details, directions and a direct booking enquiry. A regional wholesaler can explain delivery areas and minimum order sizes. We pair that content with mobile-friendly pages and an accurate Google Business Profile for eligible businesses.",
    localAreas: [
      "Jalpaiguri",
      "Cooch Behar",
      "Alipurduar",
      "Dooars & Lataguri",
      "Malbazar",
      "Raiganj",
      "Malda",
    ],
    industries: [
      {
        title: "Dooars Resorts & Eco-Stays",
        copy: "Direct-booking hospitality sites for Lataguri, Gorumara, Jaldapara, and Chalsa properties to capture wildlife travellers directly.",
      },
      {
        title: "Traders, Wholesalers & Hardware Suppliers",
        copy: "Clean B2B product showcase and enquiry websites that establish trust with buyers across North Bengal and Assam.",
      },
      {
        title: "Clinics, Schools & Local Services",
        copy: "Fast, mobile-friendly official websites with Google Maps alignment, clear service pages, and instant WhatsApp appointment enquiries.",
      },
    ],
    recommendedServices: [
      {
        label: "Website Design & Development",
        href: "/services/website-design-siliguri",
        note: "Credible, mobile-first websites for regional businesses.",
      },
      {
        label: "Local SEO & Google Business Profile",
        href: "/services/seo-siliguri",
        note: "Rank organically across North Bengal without paid ads.",
      },
      {
        label: "Brand Identity & Logo Design",
        href: "/services/branding-siliguri",
        note: "Stand out with a cohesive logo, palette, and digital kit.",
      },
      {
        label: "Social media for local businesses",
        href: socialMediaPath,
        note: "Give customers clear information on seasonal offers, services, and how to enquire.",
      },
    ],
    faqs: [
      {
        question:
          "Do you work with businesses in Jalpaiguri, Cooch Behar, and Dooars?",
        answer:
          "Yes. Based just down the highway in Siliguri, we regularly support businesses across Jalpaiguri, Malbazar, Lataguri, Alipurduar, Cooch Behar, and Malda via WhatsApp, calls, and staged online reviews.",
      },
      {
        question: "Can a small local business afford a custom website?",
        answer:
          "Yes. You do not need an oversized package to start. We can scope a focused, high-speed business website with local SEO essentials first and expand later as your enquiries grow.",
      },
      {
        question: "Will you also help set up our Google Business Profile?",
        answer:
          "Yes. We align your website’s service areas, phone number, and landing pages with your Google Business Profile so local customers find you on both Google Search and Google Maps.",
      },
    ],
    whatsapp:
      "Hi AuraKode, I run a business in Jalpaiguri/Dooars/Cooch Behar and would like to discuss a website or local SEO.",
  },
];

export function getLocationPage(slug: string) {
  return locationPages.find((item) => item.slug === slug);
}
