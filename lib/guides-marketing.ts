import type { Guide } from "./guides";
import { digitalMarketingPath, paidAdsPath, socialMediaPath } from "./marketing-services";
import { marketingPricingPath } from "./pricing";

export const marketingGuides: Guide[] = [
  {
    slug: "social-media-content-plan-local-business",
    title: "How to Plan a Month of Social Media Content for a Local Business",
    metaTitle: "Social Media Content Plan for Local Businesses",
    description: "Build an Instagram and Facebook content calendar for a local business. See what to post, how to plan reels, and which enquiries to track.",
    eyebrow: "SOCIAL MEDIA PLANNING",
    publishedOn: "2026-12-06",
    readTime: "",
    summary: "Turn a month of customer questions, product photos, and short clips into a workable publishing plan.",
    intro: "Start with what people ask before they visit, order, or book. A Siliguri bakery might hear questions about pickup times and advance orders. A trades business might hear questions about service areas and quote turnaround. Use those questions as the starting point for a calendar your team can actually produce.",
    sections: [
      { heading: "Pick an action for the month", content: "Choose a concrete goal such as more event orders, appointment requests, or quote enquiries. Decide where each post should send interested customers. A bakery introducing a gifting range might send customers to its catalogue and include a WhatsApp message prompt with their event date." },
      { heading: "Build a repeatable weekly rhythm", content: "Start with two posts a week. Use one to answer a buying question and one to show your work. For the bakery, week one could show popular box sizes and explain pickup. Week two could cover ingredient questions and show how an order is packed. Leave space for real changes in hours or availability." },
      { heading: "Plan photos and reel footage together", content: "Make a short shot list before filming. Capture the storefront, close-ups, a staff member demonstrating a process, and a clear final shot. Record vertically if the clip is for reels. When asking for a quote, clarify who captures footage, checks permission to publish it, and approves final edits." },
      { heading: "Count original assets and publishing work", content: "A carousel posted to Facebook and Instagram is one original asset shared twice. Ask which platforms need distinct formats, who writes captions, how many edits are included, and who handles public comments or private enquiries. That makes package comparisons clearer." },
      { heading: "Review enquiries before planning the next month", content: "Record the post topic, publishing date, profile visits, and qualified enquiries your team can attribute. Use that evidence to choose the next topics. A how-to post with fewer views may still be worth repeating if it led customers to ask useful buying questions." },
    ],
    related: [
      { label: "Social media marketing packages", href: socialMediaPath },
      { label: "Compare monthly marketing fees", href: marketingPricingPath },
      { label: "Digital marketing services", href: digitalMarketingPath },
    ],
    ctaTitle: "Need help planning and publishing every month?",
    ctaDescription: "Share your business type, social profiles, and the photos or clips you have. We’ll scope a manageable calendar and publishing plan.",
    ctaHref: socialMediaPath,
    ctaLabel: "Explore social media management",
  },
  {
    slug: "meta-vs-google-ads-local-business",
    title: "Meta Ads or Google Ads? A First Campaign Guide for Local Businesses",
    metaTitle: "Meta Ads vs Google Ads for Local Businesses",
    description: "Choose a first ad channel for your business. Compare Google Search and Meta Ads, plan a separate media budget, and track qualified enquiries.",
    eyebrow: "PAID CAMPAIGN PLANNING",
    publishedOn: "2026-12-06",
    readTime: "",
    summary: "Match your first paid campaign to how customers discover your offer and what they do next.",
    intro: "Choose one offer, one audience, and one action to measure before opening an ad account. A repair company trying to reach people who already need a quote has a different starting point from a sweets shop introducing a new festive gift box.",
    sections: [
      { heading: "Use Search when people already ask for the service", content: "A customer searching for an appliance repair service usually has a task in mind. Google Search is worth evaluating when you have a clear service area, a landing page that answers common questions, and staff available to respond. Set the location and search terms around the jobs you actually take." },
      { heading: "Use Meta when showing the offer helps", content: "Facebook and Instagram let you show a collection, demonstrate a service, or introduce an event visually. For a gifting campaign, show what’s in the box, when orders close, and how to ask about delivery. Send people to a clear destination such as a catalogue page, a lead form, or WhatsApp where available." },
      { heading: "Budget for management, media, and production", content: "Write down the agency fee, media spend paid to the ad platform, and any extra budget for creative, a landing page, or tracking. A larger total does not automatically mean a larger media budget. Confirm who owns the ad account, how spend is approved, and who can pause a campaign." },
      { heading: "Define what qualifies as an enquiry", content: "Count tracked clicks and form actions, then ask your team to label genuine buying enquiries. For a service-area campaign, that might mean a person within your coverage who requests the advertised service. Use the cost per qualified enquiry alongside volume when deciding whether to adjust the offer or channel." },
      { heading: "Review one change at a time", content: "Use the initial campaign to learn where prospects drop off. If people click but rarely enquire, check the landing page and the offer. If replies arrive from outside your coverage, review geographic targeting. Keep notes on changes so the next review connects outcomes with actions." },
    ],
    sources: [{ label: "Google Ads Help: manage your ad spend", href: "https://support.google.com/google-ads/answer/1704424" }],
    related: [
      { label: "Meta and Google Ads management", href: paidAdsPath },
      { label: "See example monthly ad budgets", href: marketingPricingPath },
      { label: "Organic search for local businesses", href: "/guides/how-to-rank-on-google-without-ads-siliguri" },
    ],
    ctaTitle: "Want a written scope for your first campaign?",
    ctaDescription: "Share your offer, service area, website or social profile, and the budget you’re considering.",
    ctaHref: paidAdsPath,
    ctaLabel: "Explore paid ads management",
  },
];
