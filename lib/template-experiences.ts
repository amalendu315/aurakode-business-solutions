import { templateSitePath, type WebsiteTemplate } from "./website-templates";

type Scene = {
  tab: string;
  item: number;
  heading: string;
  description: string;
  callout: string;
  action?: boolean;
};

type Experience = { heading: string; jump: string; intro: string; link: string; scenes: Scene[] };

const experiences: Record<string, Experience> = {
  "willow-dental": {
    heading: "Plan your first visit",
    jump: "Plan your visit",
    intro: "Find the right appointment and see what the practice asks for before you come in.",
    link: "See what to expect",
    scenes: [
      { tab: "New patient", item: 0, heading: "Start with a check-up", description: "Bring prior dental records if you have them and make a note of any questions for your visit.", callout: "New patients · Routine care" },
      { tab: "Routine visit", item: 1, heading: "Arrange a cleaning", description: "Choose a preferred date and a time window for reception to follow up.", callout: "Choose a date and time", action: true },
      { tab: "Specific concern", item: 2, heading: "Discuss your options", description: "Read about the consultation format and request a visit for a damaged or missing tooth.", callout: "Consultation · By appointment" },
    ],
  },
  "forma-interiors": {
    heading: "Step inside the portfolio",
    jump: "Explore the projects",
    intro: "Switch between completed design concepts and open the case study behind each one.",
    link: "Read the case study",
    scenes: [
      { tab: "Full home", item: 0, heading: "Bring daylight into the room", description: "A continuous oak wall and a simple furniture plan give an open apartment its order.", callout: "Oak · Linen · Warm stone" },
      { tab: "Renovation", item: 1, heading: "Connect the house to the courtyard", description: "Follow the material choices that join the interior and garden in one consistent scheme.", callout: "Ground floor · Built-in seating" },
      { tab: "Compact space", item: 2, heading: "Make one room work harder", description: "See how a sliding partition and a wall-mounted table change the room between day and night.", callout: "Flexible layout · Timber partition" },
    ],
  },
  "steadfast-home": {
    heading: "Scope your next job",
    jump: "Find the right service",
    intro: "Pick the closest service to see what a site visit would cover.",
    link: "See service details",
    scenes: [
      { tab: "Fit new storage", item: 0, heading: "Measure the awkward spaces", description: "Bring a few photos and rough dimensions. The site visit confirms what can fit and which materials to price.", callout: "Cabinets · Shelves · Worktops" },
      { tab: "Renovate a room", item: 1, heading: "Plan the work in stages", description: "Preview an enquiry for a renovation where demolition, fitting and final finishes can be quoted separately.", callout: "Written scope · Phased schedule", action: true },
      { tab: "Group small repairs", item: 2, heading: "Put several jobs on one visit", description: "Bundle repairs so the team can check access, parts and the order of work in one go.", callout: "Single or repeat visits" },
    ],
  },
  "meridian-engineering": {
    heading: "Find support by project stage",
    jump: "Choose your project stage",
    intro: "Switch from early design review to site handover or asset planning.",
    link: "Explore this capability",
    scenes: [
      { tab: "Before procurement", item: 0, heading: "Resolve design questions early", description: "Review design intent, open drawing comments and key approval milestones.", callout: "Design assurance" },
      { tab: "Before handover", item: 1, heading: "Make commissioning evidence visible", description: "Track the readiness checklist, collect sign-offs and build a handover package for operators.", callout: "Readiness · Evidence · Handover" },
      { tab: "During operations", item: 2, heading: "Turn asset condition into a plan", description: "Review which work needs attention first and what can remain on the longer-term programme.", callout: "Planning and replacement schedules" },
    ],
  },
  "fieldwork-academy": {
    heading: "Find your learning path",
    jump: "Find your course",
    intro: "Compare time commitment, what you’ll make, and the route into your first cohort.",
    link: "Open the curriculum",
    scenes: [
      { tab: "Visual design", item: 0, heading: "Learn to build a visual system", description: "Start with composition and typography, then take a small identity project through critique.", callout: "6 weeks · Beginner friendly" },
      { tab: "Web development", item: 1, heading: "Publish a responsive website", description: "Build a small site from semantic HTML, CSS layouts and basic browser interactions.", callout: "8 weeks · Portfolio project" },
      { tab: "Weekend workshop", item: 2, heading: "Make a product photo set", description: "Practise with one light and create a small set you could use on your own storefront.", callout: "2 sessions · Practical workshop", action: true },
    ],
  },
  "slowbrew-sessions": {
    heading: "Build your Saturday around the sessions",
    jump: "Plan your Saturday",
    intro: "Move through the agenda to see timing, format and registration.",
    link: "See session details",
    scenes: [
      { tab: "10:00 · Workshop", item: 0, heading: "A better first pour", description: "Brew with two grind sizes and compare how they change extraction.", callout: "45 minutes · Guided workshop" },
      { tab: "12:30 · Tasting", item: 1, heading: "Taste the growing regions", description: "A shared flight makes it easy to compare body, sweetness and aroma side by side.", callout: "30 minutes · Shared table" },
      { tab: "15:00 · Brew bar", item: 2, heading: "One last cup with the roaster", description: "Pick an afternoon session and preview seat registration.", callout: "60 minutes · Open session", action: true },
    ],
  },
  "ridge-journal": {
    heading: "Choose a story to settle into",
    jump: "Find a story",
    intro: "Browse field notes, local places or portraits from the eastern hills.",
    link: "Read the story",
    scenes: [
      { tab: "Places", item: 0, heading: "Before the first shutters lift", description: "A short dispatch from the hour when a market lane slowly starts to sound like itself.", callout: "3-minute read" },
      { tab: "People", item: 1, heading: "Inside the repair bench", description: "A workshop portrait about keeping everyday tools in use for a little longer.", callout: "4-minute read" },
      { tab: "Field notes", item: 2, heading: "When the ridge disappears", description: "Follow a short walk into cloud and the small things you notice when the view goes.", callout: "3-minute read" },
    ],
  },
  "loon-tea": {
    heading: "Find a tea by taste",
    jump: "Find your tea",
    intro: "Switch tasting profiles, compare pack sizes and open a product to start your basket.",
    link: "View tea",
    scenes: [
      { tab: "Bright & floral", item: 0, heading: "Darjeeling First Flush", description: "A spring black tea with a light floral finish and a crisp cup.", callout: "100 g · ₹590" },
      { tab: "Soft & green", item: 1, heading: "Spring Green", description: "A gentle green tea with a clean finish. Start with a short steep.", callout: "75 g · ₹440" },
      { tab: "A bit of everything", item: 2, heading: "Hillside Tasting Flight", description: "Four small packs to compare before committing to a full-sized tin.", callout: "4 × 20 g · ₹840" },
    ],
  },
  "cedar-ridge-stay": {
    heading: "Find the right room for your stay",
    jump: "Find your room",
    intro: "Compare room styles and check a sample rate for your dates.",
    link: "Explore the room",
    scenes: [
      { tab: "For two", item: 0, heading: "Stay close to the ridge", description: "An upper-floor room with a ridge-facing window, double bed and breakfast.", callout: "2 guests · ₹3,800 / night" },
      { tab: "More room", item: 1, heading: "Make space for the family", description: "A suite with its own sitting area and a sofa bed for a third guest.", callout: "3 guests · ₹5,600 / night", action: true },
      { tab: "A private porch", item: 2, heading: "A cabin beside the garden", description: "A quieter freestanding room with a porch for early morning tea.", callout: "2 guests · ₹4,700 / night" },
    ],
  },
  "eastern-trails": {
    heading: "Match a route to your time",
    jump: "Find your route",
    intro: "Pick a day trip, a weekend or a longer loop before opening the itinerary.",
    link: "See the itinerary",
    scenes: [
      { tab: "One day", item: 2, heading: "Spend a day in tea country", description: "Leave from Siliguri, stop at an estate and return after lunch.", callout: "1 day · Cab enquiry" },
      { tab: "A weekend", item: 0, heading: "Two days in Darjeeling", description: "Pair a walk through town with a slower start in the neighbouring tea slopes.", callout: "2 days · Private trip" },
      { tab: "Five days", item: 1, heading: "Follow the Sikkim Heritage Loop", description: "Build a private departure around a route that runs from Gangtok into West Sikkim.", callout: "5 days · Custom departure", action: true },
    ],
  },
  "axleforge-supply": {
    heading: "Start with the component you need",
    jump: "Explore part types",
    intro: "Open a specification sheet or take the exact part number into a quantity request.",
    link: "View specifications",
    scenes: [
      { tab: "Bearings", item: 0, heading: "AF-6205 Shielded Bearing", description: "Confirm the inner diameter, outer diameter and width before requesting a trade quote.", callout: "25 × 52 × 15 mm · Shielded steel" },
      { tab: "Seals", item: 1, heading: "AF-HS40 Hydraulic Seal", description: "A replacement nitrile rod seal for a 40 mm shaft. Keep the part number on the enquiry.", callout: "40 mm shaft · Nitrile" },
      { tab: "Housings", item: 2, heading: "AF-UCP206 Pillow Block", description: "Select a trade quantity and carry this exact mounted bearing unit into the request.", callout: "30 mm bore · Cast iron", action: true },
    ],
  },
};

const richImageTemplates = new Set(["forma-interiors", "loon-tea", "cedar-ridge-stay", "willow-dental", "eastern-trails", "axleforge-supply"]);

export function itemArtwork(template: WebsiteTemplate, itemSlug: string) {
  return richImageTemplates.has(template.slug) ? `/template-sites/items/${itemSlug}.webp` : undefined;
}

export function experienceFor(template: WebsiteTemplate) {
  const experience = experiences[template.slug];
  return {
    ...experience,
    scenes: experience.scenes.map((scene) => {
      const item = template.collection.items[scene.item];
      const link = scene.action ? template.action.label : experience.link;
      const href = scene.action
        ? `${templateSitePath(template.slug, template.action.slug)}?item=${item.slug}`
        : templateSitePath(template.slug, template.collection.slug, item.slug);
      return { ...scene, link, href, image: itemArtwork(template, item.slug) };
    }),
  };
}
