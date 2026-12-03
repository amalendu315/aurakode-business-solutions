export const planningTools = [
  { slug: "website-scope-planner", number: "01", name: "Plan what your website needs", category: "FIND YOUR STARTING POINT", description: "Choose what customers should be able to do and get a list of what to build.", time: "2 minutes", icon: "scope" },
  { slug: "website-launch-checklist", number: "02", name: "Check before going live", category: "MAKE THE NEXT MOVE", description: "Find out what still needs checking before you share your website with customers.", time: "3 minutes", icon: "check" },
  { slug: "project-brief-builder", number: "03", name: "Write down your project idea", category: "TURN IDEAS INTO A BRIEF", description: "Answer a few questions and get a short plan you can save or send to a developer.", time: "3 minutes", icon: "brief" },
];

export const briefPresets = {
  shop: {
    goal: "Let customers browse products and place an order online.",
    needs: "Product catalogue, checkout, payments, and delivery or pickup options.",
  },
  software: {
    goal: "Reduce delays and manual data entry in a recurring team workflow.",
    needs: "A shared status view, team roles, and a record of updates.",
  },
  brand: {
    goal: "Develop a recognisable identity that works across customer touchpoints.",
    needs: "A logo, colour palette, typography, and examples of how to apply them.",
  },
  hotel: {
    goal: "Increase direct booking enquiries from guests.",
    needs: "Room listings, photos and amenities, and an enquiry flow for dates and guest counts.",
  },
} as const;
