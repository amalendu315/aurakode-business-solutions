import type { ServicePage } from "./service-pages";

export const digitalMarketingSlug = "digital-marketing-siliguri";
export const socialMediaSlug = "social-media-marketing-siliguri";
export const paidAdsSlug = "paid-ads-management-siliguri";
export const digitalMarketingPath = `/services/${digitalMarketingSlug}`;
export const socialMediaPath = `/services/${socialMediaSlug}`;
export const paidAdsPath = `/services/${paidAdsSlug}`;

export const marketingServicePages: ServicePage[] = [
  {
    slug: digitalMarketingSlug,
    name: "Digital Marketing Services",
    summary: "Local SEO, Google Business Profile, social media content, and paid campaigns planned around your enquiry goals.",
    title: "Digital marketing services in Siliguri",
    metaTitle: "Digital Marketing Agency in Siliguri",
    description: "AuraKode offers digital marketing in Siliguri and across India. Compare local SEO, social media marketing, content creation, Meta Ads and Google Ads packages.",
    eyebrow: "Digital marketing",
    intro: "Get found on Google, stay active on Instagram and Facebook, and send interested customers to your website or WhatsApp. We help businesses in Siliguri and across India choose and manage the channels that fit their goals and budget.",
    image: "/ui-visuals/growth-path.jpg",
    imageAlt: "Planning business growth and marketing work",
    problems: [
      "Customers struggle to find your business on Google or Maps.",
      "Your social profiles, website, and enquiry channels are disconnected.",
      "You have a marketing budget but need to decide how to use it and measure enquiries.",
    ],
    approach: [
      { title: "Audit your current channels", copy: "Review your website, search presence, social profiles, competitors, and enquiry journey." },
      { title: "Set the monthly scope", copy: "Choose the search, social, content, or paid campaign work that fits your goals and resources." },
      { title: "Measure customer actions", copy: "Review channel performance and available call, form, or WhatsApp enquiry data to guide the next month." },
    ],
    deliverables: [
      "Digital marketing audit and prioritised action plan",
      "Local SEO, Google Business Profile setup and Maps visibility",
      "Social media management, content strategy, and copywriting",
      "Meta and Google Ads management as an optional service",
      "Campaign landing pages and conversion tracking scoped to your setup",
      "Email or WhatsApp campaign setup, tools and ongoing work quoted to scope",
    ],
    result: "Start with a one-time audit, choose a single channel, or combine local SEO and social media in a monthly package.",
    proof: {
      label: "Monthly reporting",
      title: "See what leads to enquiries",
      copy: "We agree which actions to track before work begins and report what the available data shows. For example, a click to open WhatsApp and a conversation recorded by your team are two separate measures.",
    },
    faqs: [
      { question: "How much does digital marketing cost in Siliguri?", answer: "Costs depend on the channels, content volume, and tracking setup. The starting prices below cover our listed scope. Ad spend, production, and extra software have separate budgets." },
      { question: "Can I start with just Google Maps or social media?", answer: "Yes. You can start with Google Business Profile setup, local SEO, social media management, or a paid campaign and add another service when the need is clear." },
      { question: "Can you handle marketing for a business outside Siliguri?", answer: "Yes. Planning, publishing, campaign management, and reporting can be handled remotely across India. On-site shoots and travel are quoted separately." },
    ],
    whatsapp: "Hi AuraKode, I'd like a digital marketing quote. My business, location and main goal are:",
    relatedSlugs: [socialMediaSlug, paidAdsSlug, "seo-siliguri", "website-design-siliguri"],
  },
  {
    slug: socialMediaSlug,
    name: "Social Media Marketing Services",
    summary: "Instagram and Facebook management, content calendars, branded posts, carousels, reels, and reporting.",
    title: "Social media marketing services in Siliguri",
    metaTitle: "Social Media Marketing Agency in Siliguri",
    description: "Compare AuraKode’s social media marketing packages in Siliguri for Instagram, Facebook, content calendars, post design, reels, publishing and monthly reporting.",
    eyebrow: "Social media marketing",
    intro: "Keep your Instagram and Facebook active with useful content, consistent design, and clear next steps for customers. AuraKode plans, creates, and publishes content for businesses in Siliguri and across India.",
    image: "/ui-visuals/stronger-presence.jpg",
    imageAlt: "Workspace for planning a business’s online presence",
    problems: [
      "Posting regularly takes time away from running your business.",
      "You have photos and videos but need a clear content plan and someone to edit them.",
      "People engage with posts but struggle to find the right way to enquire or order.",
    ],
    approach: [
      { title: "Plan the content", copy: "Review your profiles, brand, customer questions, and seasonal offers, then agree on a monthly calendar." },
      { title: "Create, approve, and publish", copy: "Design posts, write captions, edit reels from supplied footage, and schedule approved content." },
      { title: "Review what worked", copy: "Use platform insights to review reach, engagement, profile visits, and available enquiry data." },
    ],
    deliverables: [
      "Instagram and Facebook profile review and content strategy",
      "Monthly content calendar, captions, and scheduled publishing",
      "Branded static posts and carousels",
      "Short-form reel editing from footage you supply",
      "Comment and message monitoring on the Scale plan",
      "Monthly reporting and next-month content priorities",
    ],
    result: "Pick a one-channel plan or share content across Instagram and Facebook. Monthly content allowances count original assets across both channels.",
    proof: {
      label: "Content production",
      title: "Have photos and videos already?",
      copy: "Send us existing product photos, behind-the-scenes clips, or footage from your team. We plan around the material you have and can quote separately for an on-site shoot, travel, extra edits, or licensed assets.",
    },
    faqs: [
      { question: "Who supplies the footage for reels?", answer: "You supply the footage in the monthly packages. We can provide a shot list, or quote a shoot separately based on location, time, and production needs." },
      { question: "Do the packages include paid boosts or Meta Ads?", answer: "Paid campaigns are available as a separate service. Your approved ad budget is billed directly by the platform." },
      { question: "Can you manage LinkedIn, YouTube, or additional accounts?", answer: "Yes. We quote additional channels and accounts according to content format, publishing frequency, and community management needs." },
    ],
    whatsapp: "Hi AuraKode, I'd like a social media marketing quote. My business and current social profiles are:",
    relatedSlugs: [digitalMarketingSlug, paidAdsSlug, "branding-siliguri", "seo-siliguri"],
  },
  {
    slug: paidAdsSlug,
    name: "Meta & Google Ads Management",
    summary: "Meta Ads for Facebook and Instagram, Google Search Ads, campaign optimisation, and conversion reporting.",
    title: "Meta Ads and Google Ads management in Siliguri",
    metaTitle: "Meta Ads & Google Ads Agency in Siliguri",
    description: "Get Meta Ads and Google Search Ads management from AuraKode in Siliguri. See campaign fees, separate ad budgets, tracking, and monthly reporting.",
    eyebrow: "Paid ads management",
    intro: "Run Facebook and Instagram ads for discovery, lead forms, or WhatsApp enquiries, and use Google Search Ads when customers are already looking for what you sell. We set up, monitor, and optimise campaigns using a budget you approve.",
    image: "/ui-visuals/digital-systems.jpg",
    imageAlt: "Digital workspace for campaign planning and performance measurement",
    problems: [
      "Boosted posts generate activity but give you little information about enquiries.",
      "Search ads send visitors to a page with no clear way to call, book, or buy.",
      "Ad spend, agency fees, and the cost of creative are hard to compare.",
    ],
    approach: [
      { title: "Choose a goal and budget", copy: "Review the offer, service area, landing page, and account access, then pick an appropriate first campaign." },
      { title: "Set up and launch", copy: "Build the campaign, write ad copy, and configure available conversion tracking in your account." },
      { title: "Optimise and report", copy: "Review search terms, audiences, creative, and recorded conversions, then adjust based on the available data." },
    ],
    deliverables: [
      "Meta Ads for Facebook and Instagram, including lead form or WhatsApp campaigns where appropriate",
      "Google Search Ads with keyword and search-term management",
      "Campaign setup, audience research, ad copy, and ongoing optimisation",
      "Basic conversion tracking on compatible accounts and websites",
      "Monthly reporting on spend, campaign actions, and cost per tracked result",
      "Retargeting, new landing pages, production, and advanced tracking scoped separately",
    ],
    result: "Start with one platform and one priority offer. Your business keeps its own ad account and pays the platform directly for media spend.",
    proof: {
      label: "Campaign costs",
      title: "See the full monthly cost before launch",
      copy: "Your quote lists our management fee, the proposed platform budget, and any extra creative, tracking, or landing page work. The budget examples on the pricing page are for planning and can be adjusted to the campaign.",
    },
    faqs: [
      { question: "Is my ad budget included in the monthly fee?", answer: "Your monthly management fee covers our campaign work. Meta or Google bills your approved ad spend directly, and agreed extras and applicable taxes are separate." },
      { question: "Does AuraKode guarantee a number of leads?", answer: "Lead volume varies with demand, the offer, competition, budget, and the customer journey. We review the data with you and optimise around the agreed campaign objective." },
      { question: "Do I need a website before running ads?", answer: "Some Meta campaigns can use a lead form or WhatsApp. Google Search campaigns generally need a suitable destination, which we review before campaign setup." },
    ],
    whatsapp: "Hi AuraKode, I'd like a Meta or Google Ads quote. My business, target location and planned ad budget are:",
    relatedSlugs: [digitalMarketingSlug, socialMediaSlug, "seo-siliguri", "website-design-siliguri"],
  },
];
