import { b2bCatalogueSlug } from "./service-pages";
import { digitalMarketingPath, digitalMarketingSlug, paidAdsPath, paidAdsSlug, socialMediaPath, socialMediaSlug } from "./marketing-services";
import { whatsappUrl } from "./whatsapp";

export const pricingPath = "/pricing";
export const brochurePath = "/downloads/aurakode-business-services-brochure.pdf";
export const marketingPricingSection = "digital-marketing";
export const marketingPricingPath = `${pricingPath}#${marketingPricingSection}`;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return rupees.format(amount);
}

type Offer = {
  name: string;
  description: string;
  amount?: number;
  monthly?: boolean;
  href?: string;
};

export function startingPrice({ amount, monthly }: Offer) {
  return amount === undefined ? "Custom quote" : `From ${formatPrice(amount)}${monthly ? "/mo" : ""}`;
}

export const storePackages = [
  {
    id: "store-launch",
    name: "Store Launch",
    goal: "Launch my store",
    amount: 30000,
    description: "Up to 30 products, UPI and card payments, and local delivery or pickup.",
    firstYearIncluded: false,
    profile: "Google Business Profile setup add-on",
    profileAmount: 4500,
  },
  {
    id: "store-growth",
    name: "Store Growth",
    goal: "Grow my store",
    amount: 47500,
    description: "Up to 100 products, advanced filters, and custom delivery rules.",
    firstYearIncluded: true,
    profile: "Google Business Profile setup add-on (30% off)",
    profileAmount: 3150,
  },
  {
    id: "advanced-store",
    name: "Advanced Store",
    goal: "Sell to dealers",
    amount: 80000,
    description: "Add dealer pricing, bulk enquiries, invoicing, and stock integration.",
    firstYearIncluded: true,
    profile: "Google Business Profile setup included",
  },
];

export function storeEnquiryUrl(plan: (typeof storePackages)[number], addProfile = false) {
  const profileAmount = plan.profileAmount;
  const addOn = addProfile && profileAmount !== undefined
    ? ` with Google Business Profile setup (${formatPrice(profileAmount)} add-on)`
    : "";
  return whatsappUrl(`Hi AuraKode, I'd like a written quote for ${plan.name} (${formatPrice(plan.amount)})${addOn}.`);
}

const website = {
  name: "Business Website",
  amount: 24000,
  description: "Up to five mobile-friendly pages with WhatsApp, an enquiry form, Google Maps, and basic on-page SEO.",
  href: "/services/website-design-siliguri",
};

const googleProfile = {
  name: "Google Business Profile",
  amount: 4500,
  description: "Setup or optimisation for one eligible business location, including business details, photos, and verification guidance.",
  href: "/services/seo-siliguri",
};

const onlineStore = {
  name: "Online Store",
  amount: storePackages[0].amount,
  description: "Start with up to 30 products, online checkout, and a dashboard for managing products and orders.",
  href: "#online-stores",
};

const logo = {
  name: "Logo Design",
  amount: 7500,
  description: "Primary and alternate logos with print-ready files.",
  href: "/services/branding-siliguri",
};

const identity = {
  name: "Brand Identity Kit",
  amount: 16000,
  description: "Logo system, brand colours, typography, and usage guidance.",
  href: logo.href,
};

const onPageSeo = {
  name: "On-page SEO Setup",
  amount: 5000,
  description: "Improve on-page search signals on the website.",
  href: googleProfile.href,
};

const localSeo = {
  name: "Local SEO",
  amount: 9500,
  monthly: true,
  description: "Local keyword research, on-page updates, and reporting.",
  href: googleProfile.href,
};

const socialPlans = [
  {
    name: "Social Starter",
    amount: 9500,
    monthly: true,
    description: "One channel (Instagram or Facebook), up to 8 static posts, captions, scheduling, a content calendar, and a monthly report.",
  },
  {
    name: "Social Growth",
    amount: 14500,
    monthly: true,
    description: "Instagram and Facebook, up to 8 static posts or carousels and 4 reels from supplied footage, with captions, publishing, and monthly reporting.",
  },
  {
    name: "Social Scale",
    amount: 24000,
    monthly: true,
    description: "Instagram and Facebook, up to 12 static posts or carousels and 6 reels from supplied footage, plus weekday comment and inbox monitoring and a monthly review call.",
  },
] satisfies Offer[];

export const paidAdsPlans = [
  {
    name: "Meta Ads Management",
    amount: 7500,
    monthly: true,
    description: "One Meta campaign for Facebook and Instagram, including setup, audience, ad copy, basic creative adaptation, optimisation, and reporting.",
    exampleBudget: 10000,
  },
  {
    name: "Google Search Ads Management",
    amount: 9500,
    monthly: true,
    description: "One Google Search campaign, including keyword research, ad copy, basic conversion tracking, search-term review, and reporting.",
    exampleBudget: 15000,
  },
  {
    name: "Meta + Google Ads Management",
    amount: 15000,
    monthly: true,
    description: "One Meta campaign and one Google Search campaign with coordinated tracking, optimisation, and monthly reporting.",
    exampleBudget: 25000,
  },
];

const marketingPlans = [
  {
    name: "Digital Marketing Audit",
    amount: 5500,
    description: "One-time review of your website, local search, social profiles, and enquiry tracking, with a prioritised action plan.",
  },
  {
    name: "Local Visibility & Social",
    amount: localSeo.amount + socialPlans[1].amount,
    monthly: true,
    description: "Local SEO and Social Growth together, with shared planning and reporting. Google Business Profile setup, when needed, starts at ₹4,500 one-time.",
  },
] satisfies Offer[];

export const marketingOfferGroups: { name: string; href: string; offers: Offer[] }[] = [
  { name: "Digital marketing", href: digitalMarketingPath, offers: marketingPlans },
  { name: "Social media marketing", href: socialMediaPath, offers: socialPlans },
  { name: "Meta & Google Ads", href: paidAdsPath, offers: paidAdsPlans },
];

export const marketingExtras = "Ad spend is paid directly to Meta or Google. Shoots, travel, extra creatives or revisions, paid assets and tools, landing pages, and advanced tracking are quoted separately when needed. Applicable taxes are extra.";

export function marketingEnquiryUrl(offer: Offer) {
  return whatsappUrl(`Hi AuraKode, I'd like a written quote for ${offer.name} (${startingPrice(offer)}). My business and main marketing goal are:`);
}

const software = {
  name: "Business Software & Dashboards",
  description: "Custom dashboards, stock systems, portals, and automations scoped to your workflow.",
  href: "/services/custom-software-west-bengal",
};

const catalogue = {
  name: "B2B Product Catalogue",
  description: "We quote after reviewing your product count, source data, filters, and integration needs.",
  href: `/services/${b2bCatalogueSlug}`,
};

export const coreOffers: Offer[] = [googleProfile, website, onlineStore];

export const supportOfferGroups: { name: string; offers: Offer[] }[] = [
  {
    name: "Branding & design",
    offers: [logo, identity, {
      name: "Sales & Social Design",
      description: "Brochures, sales decks, social templates, and launch materials.",
      href: logo.href,
    }],
  },
  {
    name: "SEO & website care",
    offers: [onPageSeo, localSeo, {
      name: "Website Care",
      amount: 3000,
      monthly: true,
      description: "Routine updates, backups, and site health checks.",
    }],
  },
  { name: "Software & B2B", offers: [software, catalogue] },
];

export const servicePricing: Record<string, { offers: Offer[]; section: string; note?: string }> = {
  "website-design-siliguri": { offers: [website], section: "websites-and-google" },
  "branding-siliguri": { offers: [logo, identity], section: "branding-and-support" },
  "seo-siliguri": {
    offers: [googleProfile, onPageSeo, localSeo],
    section: "branding-and-support",
    note: "Google Business Profile itself is free. Our fee covers setup or optimisation.",
  },
  [digitalMarketingSlug]: { offers: marketingPlans, section: marketingPricingSection, note: marketingExtras },
  [socialMediaSlug]: {
    offers: socialPlans,
    section: marketingPricingSection,
    note: "Monthly counts are original assets across the selected channels. Shoots, stock assets, extra channels, and extra production are quoted separately. Applicable taxes are extra.",
  },
  [paidAdsSlug]: { offers: paidAdsPlans, section: marketingPricingSection, note: marketingExtras },
  "ecommerce-website-siliguri": { offers: [onlineStore], section: "online-stores" },
  "custom-software-west-bengal": { offers: [software], section: "branding-and-support" },
  "hotel-homestay-website-darjeeling-sikkim": {
    offers: [{
      name: "Hotel & Homestay Website",
      description: "We quote based on the property, room listings, booking flow, and any integrations.",
    }],
    section: "websites-and-google",
  },
  [b2bCatalogueSlug]: { offers: [catalogue], section: "branding-and-support" },
};
