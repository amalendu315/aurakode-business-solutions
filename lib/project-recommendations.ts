import type { ServiceDemo } from "@/lib/service-demos";

export const recommendations = {
  website: {
    goal: "Get more calls or messages",
    title: "Start with a simple website that brings in calls",
    why: "A website gives people one place to see what you do, trust your work and contact you.",
    steps: ["Pick the one service you want enquiries for first.", "Gather two examples of your work and one client quote.", "Choose how customers should reach you: call, WhatsApp, or a short form."],
    tool: "website-scope-planner",
    action: "Plan my website",
  },
  shop: {
    goal: "Sell products online",
    title: "Start with a small online shop",
    why: "A shop makes sense when customers should choose a product and place an order themselves. If each order needs a custom price, start with a product list and a message button.",
    steps: ["Choose the products you can keep in stock and photograph well.", "Decide where you deliver and whether you offer store pickup.", "Write your delivery and return terms before taking orders."],
    tool: "project-brief-builder",
    action: "Plan my online shop",
  },
  software: {
    goal: "Cut down on manual work",
    title: "Fix one task your team repeats",
    why: "Put order updates or approvals in one shared place so your team can see what happens next.",
    steps: ["Pick a recurring task with frequent delays or rework.", "List who starts it, who approves it, and who finishes it.", "Gather a sample spreadsheet or form the team uses today."],
    tool: "project-brief-builder",
    action: "Plan my team’s changes",
  },
  brand: {
    goal: "Build my brand",
    title: "Decide what customers should remember about you",
    why: "That decision helps you choose a logo, colours and type that work on everything from signage to social posts.",
    steps: ["Describe your typical customer and what they should remember about you.", "Collect reference brands and note what works for your audience.", "List the first places your identity needs to appear, from signage to social profiles."],
    tool: "project-brief-builder",
    action: "Plan my brand refresh",
  },
  seo: {
    goal: "Get found on Google",
    title: "Make your main service easier to find on Google",
    why: "Customers need to know what you offer and where you work. Start with one priority service and one area you serve.",
    steps: ["Choose the service and city people are most likely to search for.", "Publish a page that explains the service and link to it from your homepage.", "Check that your website and Google Business Profile show the same contact details."],
    tool: "website-launch-checklist",
    action: "Make a list of what to check",
  },
  hotel: {
    goal: "Get more room bookings",
    title: "Make it easier for guests to ask about a room",
    why: "Current room details and a simple enquiry can help guests reach you directly. Start there if you confirm availability by hand.",
    steps: ["List room types with current photos, amenities and occupancy.", "Decide who handles availability and how quickly they can respond.", "Make it easy to share travel dates and guest counts in an enquiry."],
    tool: "project-brief-builder",
    action: "Plan my booking website",
  },
} satisfies Record<ServiceDemo["id"], {
  goal: string;
  title: string;
  why: string;
  steps: string[];
  tool: "website-scope-planner" | "website-launch-checklist" | "project-brief-builder";
  action: string;
}>;

export const websiteCostGuide = "/guides/website-design-cost-siliguri-2026";

export function recommendationHref(id: ServiceDemo["id"]) {
  const { tool } = recommendations[id];
  const path = `/tools/${tool}`;
  return tool === "project-brief-builder" ? `${path}?goal=${id}` : path;
}
