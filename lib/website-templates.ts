export const websiteTemplatesPath = "/templates";
export const websiteDesignPath = "/services/website-design-siliguri";

export const templateGroups = ["Business & services", "Retail & wholesale", "Hospitality & travel", "Publishing & campaigns"] as const;

type Listing = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  details: string;
  facts: string[];
  price?: number;
};

type Workflow = "enquiry" | "appointment" | "application" | "cart" | "quote" | "stay" | "trip" | "subscribe" | "registration";

export type WebsiteTemplate = {
  slug: string;
  name: string;
  group: (typeof templateGroups)[number];
  category: string;
  headline: string;
  description: string;
  imageAlt: string;
  previewImage?: string;
  features: string[];
  collection: { slug: string; label: string; intro: string; items: Listing[] };
  about: { title: string; paragraphs: string[]; facts: string[] };
  action: { slug: string; label: string; mode: Workflow };
};

export const websiteTemplates: WebsiteTemplate[] = [
  {
    slug: "kesar-mithai", name: "Kesar Mithai", group: "Business & services", category: "Restaurant, café & sweets shop",
    headline: "A little box of celebration.",
    description: "A Palampur mithai storefront with a searchable menu, celebration gifting and a pickup bag.",
    imageAlt: "An open box of assorted Indian sweets on oxblood cloth",
    previewImage: "/template-sites/kesar/storefront-preview.webp",
    features: ["Searchable sweet menu", "Celebration gifting", "Multi-item pickup bag"],
    collection: { slug: "menu", label: "Sweet menu", intro: "Browse classics, pick a box, and see what’s available for pickup.", items: [
      { slug: "motichoor", title: "Motichoor laddoo", category: "Sweets", summary: "Fine boondi with pistachio and cardamom.", details: "Small boondi pearls are shaped into laddoos and finished with chopped pistachio. Choose a 500 g box for pickup.", facts: ["500 g box", "Contains dairy and nuts"], price: 320 },
      { slug: "kaju-katli", title: "Kaju katli", category: "Sweets", summary: "Thin pieces of cashew and sugar.", details: "A smooth cashew sweet cut into diamonds. Ask about larger boxes for family events.", facts: ["500 g box", "Contains cashew"], price: 480 },
      { slug: "celebration-box", title: "Celebration box", category: "Gift boxes", summary: "Three sweets in a 1 kg gift box.", details: "A mixed box of motichoor, kaju katli and besan laddoo. Select a pickup date for your celebration.", facts: ["1 kg assortment", "Pre-order for pickup"], price: 760 },
      { slug: "kesar-peda", title: "Kesar peda", category: "Sweets", summary: "Soft milk peda with saffron and pistachio.", details: "Small rounds of slow-cooked milk solids scented with saffron and finished with pistachio.", facts: ["500 g box", "Contains dairy and nuts"], price: 420 },
      { slug: "besan-laddoo", title: "Besan laddoo", category: "Sweets", summary: "Roasted gram flour, ghee and sliced almonds.", details: "Gram flour is roasted slowly for a nutty flavour, then shaped by hand and finished with sliced almonds.", facts: ["500 g box", "Contains dairy and nuts"], price: 340 },
      { slug: "pista-barfi", title: "Pista barfi", category: "Sweets", summary: "Pistachio squares with a soft, fine crumb.", details: "A pistachio-forward barfi finished with a little edible silver leaf.", facts: ["500 g box", "Contains dairy and nuts"], price: 510 },
    ] },
    about: { title: "Visit the sweet shop", paragraphs: ["Stop by the counter to browse the day’s trays or arrange a pickup in advance.", "This sample shop is set in Palampur, Himachal Pradesh."], facts: ["Open daily · 10 am–8 pm", "Pickup and bulk gifting"] },
    action: { slug: "pickup", label: "Plan a pickup", mode: "appointment" },
  },
  {
    slug: "willow-dental", name: "Willow Dental", group: "Business & services", category: "Clinic & professional practice",
    headline: "Dental care, with time to talk.",
    description: "A clinic website with treatment pages, guidance for new patients and appointment requests.",
    imageAlt: "Sunlit dental treatment room", features: ["Treatment pages", "First-visit guide", "Appointment requests"],
    collection: { slug: "treatments", label: "Treatments", intro: "See what to expect at each type of visit.", items: [
      { slug: "check-up", title: "Dental check-up", category: "Routine care", summary: "Discuss what brought you in and ask what happens next.", details: "Check in with reception before your visit. Your appointment starts with a conversation about what brought you in and what you’d like to cover.", facts: ["New patients welcome", "Bring any prior dental records"] },
      { slug: "cleaning", title: "Dental cleaning", category: "Routine care", summary: "Speak with the practice about arranging a cleaning.", details: "Select a preferred time window and reception will follow up about the appointment. Ask in advance if you’d like to know how long to set aside.", facts: ["Appointment required", "Ask reception about visit length"] },
      { slug: "restorative-care", title: "Restorative consultation", category: "Consultations", summary: "Discuss a damaged or missing tooth with the practice.", details: "Bring along any previous records that relate to your concern. Reception can check what to bring and confirm your appointment time.", facts: ["Consultation visit", "Scheduling confirmed by reception"] },
    ] },
    about: { title: "Your first visit to Willow", paragraphs: ["Check in at reception ten minutes before your appointment.", "Bring any prior dental records and your questions for the appointment."], facts: ["Monday–Saturday · 9 am–6 pm", "Appointments through reception"] },
    action: { slug: "appointments", label: "Request a visit", mode: "appointment" },
  },
  {
    slug: "forma-interiors", name: "Forma Interiors", group: "Business & services", category: "Portfolio & creative studio",
    headline: "Rooms that work for the way you live.",
    description: "An interiors portfolio with individual case studies, a studio profile and a project brief.",
    imageAlt: "A warm living room with wood and linen", features: ["Project portfolio", "Case studies", "Project briefs"],
    collection: { slug: "projects", label: "Portfolio", intro: "Step inside three residential design concepts.", items: [
      { slug: "garden-apartment", title: "The Garden Apartment", category: "Full home", summary: "Daylight and soft texture in an open living space.", details: "The concept shifts the seating towards the window and adds shallow oak storage along the longest wall. Woven linen and warm stone bring quieter texture to the room.", facts: ["Living and dining", "Oak, linen and stone"] },
      { slug: "courtyard-house", title: "Courtyard House", category: "Renovation", summary: "A family home arranged around a central courtyard.", details: "A continuous floor treatment connects the courtyard, dining table and kitchen. Deep built-in benches keep the edges useful while preserving an open centre.", facts: ["Ground-floor renovation", "Built-in storage"] },
      { slug: "sunday-studio", title: "Sunday Studio", category: "Small spaces", summary: "A compact home designed to host overnight guests.", details: "A sliding partition creates privacy at night while a wall-mounted table frees the main room during the day.", facts: ["Compact apartment", "Flexible layout"] },
    ] },
    about: { title: "A small residential design studio", paragraphs: ["Forma works on room refreshes, whole-home concepts and renovation planning.", "Projects begin with photos, a floor plan where available, and a conversation about how you use the space."], facts: ["Space planning", "Finishes and furnishings"] },
    action: { slug: "project-brief", label: "Start a project", mode: "enquiry" },
  },
  {
    slug: "steadfast-home", name: "Steadfast Homeworks", group: "Business & services", category: "Local business & trades",
    headline: "Get the small jobs done. Plan the bigger ones.",
    description: "A trades website with service pages, job coverage and requests for site visits.",
    imageAlt: "A carpenter fitting a timber cabinet", features: ["Service pages", "Coverage areas", "Quote requests"],
    collection: { slug: "services", label: "Services", intro: "Find the right trade for your next repair or renovation.", items: [
      { slug: "carpentry", title: "Carpentry & storage", category: "Interiors", summary: "Fitted shelving, worktops and cabinet repairs.", details: "We assess dimensions and existing fittings during a site visit, then list the labour and materials in the estimate.", facts: ["Built-ins and repairs", "Measurements on site"] },
      { slug: "room-renovations", title: "Room renovations", category: "Renovation", summary: "Phased work for a kitchen, office or utility room.", details: "The estimate covers preparation, removal, fitting and finishing. Each stage can be scheduled around access to the property.", facts: ["Kitchens and utility rooms", "Written scope"] },
      { slug: "maintenance", title: "Property maintenance", category: "Repairs", summary: "Small repairs for managed homes and shops.", details: "Group several jobs in one request and attach photos when the team follows up about the visit.", facts: ["Residential and commercial", "Single or repeat visits"] },
    ] },
    about: { title: "Service areas and hours", paragraphs: ["This sample serves Siliguri, Matigara and surrounding neighbourhoods.", "For a first quote, share the job type and preferred visit window."], facts: ["Monday–Saturday", "Scheduled site visits"] },
    action: { slug: "request-quote", label: "Request a quote", mode: "enquiry" },
  },
  {
    slug: "meridian-engineering", name: "Meridian Engineering", group: "Business & services", category: "Corporate & professional services",
    headline: "Engineering for the next phase.",
    description: "A corporate site with capability pages, client-ready credentials and a procurement enquiry.",
    imageAlt: "A modern glass office atrium", features: ["Capabilities", "Company profile", "Procurement enquiries"],
    collection: { slug: "capabilities", label: "Capabilities", intro: "Explore the teams that support facility and infrastructure projects.", items: [
      { slug: "design-assurance", title: "Design assurance", category: "Engineering", summary: "Structured technical review before procurement.", details: "Review gates include the design brief, a drawing register and tracked resolution of technical comments.", facts: ["Design review", "Documented findings"] },
      { slug: "commissioning", title: "Commissioning support", category: "Delivery", summary: "Readiness checks and handover documentation.", details: "We coordinate the checklist, evidence register and team walkthrough so the handover package has clear owners.", facts: ["Readiness reviews", "Handover packages"] },
      { slug: "asset-planning", title: "Asset planning", category: "Advisory", summary: "Prioritised maintenance and replacement planning.", details: "The team turns asset and inspection data into a phased plan that facility operators can use for budgeting.", facts: ["Asset registers", "Programme planning"] },
    ] },
    about: { title: "Company and procurement profile", paragraphs: ["Meridian is a fictional engineering practice serving project owners, consultants and contractors.", "Procurement teams can send a project type and request a capabilities discussion."], facts: ["Engineering, advisory and delivery", "Project-based engagement"] },
    action: { slug: "contact", label: "Discuss a project", mode: "enquiry" },
  },
  {
    slug: "fieldwork-academy", name: "Fieldwork Academy", group: "Business & services", category: "Education & training",
    headline: "Learn by making real things.",
    description: "An academy site with a course catalogue, curriculum pages and a cohort application.",
    imageAlt: "A sunlit design classroom with worktables", features: ["Course catalogue", "Curriculum pages", "Applications"],
    collection: { slug: "courses", label: "Courses", intro: "Find a programme by subject and open its curriculum.", items: [
      { slug: "visual-design", title: "Visual Design Foundations", category: "Design", summary: "Learn layout, typography and hierarchy over six weeks.", details: "Week one begins with observation and composition. Later sessions introduce type scales and responsive layouts, ending in a small visual identity project.", facts: ["6 weeks", "Beginner friendly"] },
      { slug: "web-studio", title: "Web Studio", category: "Development", summary: "Build and publish a responsive website.", details: "The programme covers semantic HTML, CSS layouts, basic interactions and a final project review before publication.", facts: ["8 weeks", "Portfolio project"] },
      { slug: "weekend-photo", title: "Weekend Product Photography", category: "Photography", summary: "A practical studio session for small brands.", details: "Learn to position one light, style a product and capture a set of still-life photos for a shop page.", facts: ["2 sessions", "Hands-on workshop"] },
    ] },
    about: { title: "How Fieldwork teaches", paragraphs: ["Classes combine live demonstrations, individual practice and feedback on completed work.", "Applicants can choose an upcoming cohort and see what the application asks for."], facts: ["Small cohorts", "Practical final projects"] },
    action: { slug: "apply", label: "Apply for a course", mode: "application" },
  },
  {
    slug: "slowbrew-sessions", name: "Slowbrew Sessions", group: "Publishing & campaigns", category: "Campaign landing page & events",
    headline: "A slower Saturday, one good cup at a time.",
    description: "A focused campaign with a schedule, a venue guide and a separate registration step.",
    imageAlt: "Pour-over coffee with warm sunlight", features: ["Event schedule", "Venue guide", "Registration"],
    collection: { slug: "schedule", label: "Schedule", intro: "Plan your day around three tasting and workshop sessions.", items: [
      { slug: "brew-basics", title: "Brew Basics", category: "Workshop", summary: "Dial in a simple pour-over recipe.", details: "The group brews two cups with different grind sizes, then compares how extraction changes the taste.", facts: ["10:00 am", "45 minutes"] },
      { slug: "origin-table", title: "Origin Table", category: "Tasting", summary: "Taste coffees from three growing regions.", details: "Taste a flight at the shared table and compare notes on sweetness, body and aroma.", facts: ["12:30 pm", "30 minutes"] },
      { slug: "brew-bar", title: "Open Brew Bar", category: "Tasting", summary: "Try a recipe with the guest roaster.", details: "The bar closes the day with a guided open session. Guests can request a demonstration of their favourite recipe.", facts: ["3:00 pm", "60 minutes"] },
    ] },
    about: { title: "Getting to the session", paragraphs: ["The sample event takes place at a fictional studio in Siliguri. The venue page can hold parking, accessibility and arrival details.", "Choose a session to try the event registration flow."], facts: ["Small-group sessions", "Sample event registration"] },
    action: { slug: "register", label: "Register for a session", mode: "registration" },
  },
  {
    slug: "ridge-journal", name: "The Ridge Journal", group: "Publishing & campaigns", category: "Blog, magazine & editorial",
    headline: "Notes from the hills.",
    description: "An editorial website with a searchable article archive, full stories and newsletter signup.",
    imageAlt: "Hiker overlooking a misty ridge", features: ["Topic archive", "Full articles", "Newsletter signup"],
    collection: { slug: "stories", label: "Stories", intro: "Browse essays on places, work and everyday life in the eastern hills.", items: [
      { slug: "before-the-market", title: "Before the market opens", category: "Places", summary: "The quiet hour between the first kettle and the morning crowd.", details: "At six, the shutters are still down but the stairway already smells of ginger. The tea seller measures water by the cup and leaves the lid ajar. By seven, the first sacks of oranges have travelled uphill and the lane begins to sound like itself.", facts: ["Morning dispatch", "3-minute read"] },
      { slug: "repair-trade", title: "A small trade in repairs", category: "People", summary: "A workshop that keeps old tools useful.", details: "The repair bench is only deep enough for a vice and a saucer of screws. Customers arrive with blunt blades and handles rubbed smooth. A second life begins when someone asks whether a thing can be fixed.", facts: ["Workshop notes", "4-minute read"] },
      { slug: "walking-in-rain", title: "Walking into the rain", category: "Field notes", summary: "What changes when the ridge disappears into cloud.", details: "The view goes first and the sound of water takes its place. An hour later the slope opens just enough to show one roof and a line of trees. The best part of the walk is the reason it takes longer than planned.", facts: ["Trail journal", "3-minute read"] },
    ] },
    about: { title: "About the journal", paragraphs: ["The Ridge Journal is a fictional independent publication focused on short, place-based writing.", "The archive groups stories by topic so a small publication can grow without losing its older pieces."], facts: ["Places, people and field notes", "Monthly reading list"] },
    action: { slug: "newsletter", label: "Join the reading list", mode: "subscribe" },
  },
  {
    slug: "loon-tea", name: "Loon & Leaf Tea", group: "Retail & wholesale", category: "E-commerce & D2C store",
    headline: "Tea worth slowing down for.",
    description: "An online tea shop with product details, a working basket and simulated checkout.",
    imageAlt: "Tea tins and cups on a cream background", features: ["Product filters", "Basket", "Guest checkout"],
    collection: { slug: "shop", label: "Shop teas", intro: "Find your cup by tea style, or browse the full collection.", items: [
      { slug: "first-flush", title: "Darjeeling First Flush", category: "Black tea", summary: "A bright spring tea with a light floral finish.", details: "Loose-leaf black tea in a resealable 100 g tin. A lighter cup for quiet mornings.", facts: ["100 g loose leaf", "Floral and crisp"], price: 590 },
      { slug: "spring-green", title: "Spring Green", category: "Green tea", summary: "Soft vegetal notes and a clean finish.", details: "A gentle green tea in a 75 g tin. Start with a short steep and adjust to taste.", facts: ["75 g loose leaf", "Fresh and grassy"], price: 440 },
      { slug: "tasting-flight", title: "Hillside Tasting Flight", category: "Gift sets", summary: "Four short tasting packs in a gift sleeve.", details: "A small set for trying different tea styles before choosing a full-sized tin.", facts: ["4 × 20 g packs", "Gift sleeve included"], price: 840 },
    ] },
    about: { title: "Delivery and brewing", paragraphs: ["The sample store illustrates a pan-India shipping workflow and multiple pack sizes.", "You can add several teas to the basket, adjust quantities, then try a mock guest checkout."], facts: ["Loose-leaf tins and gift sets", "Sample checkout in INR"] },
    action: { slug: "basket", label: "Basket", mode: "cart" },
  },
  {
    slug: "cedar-ridge-stay", name: "Cedar Ridge Stay", group: "Hospitality & travel", category: "Hotel, resort & homestay",
    headline: "Wake up with the hills.",
    description: "A direct-booking property site with room pages, amenity details and a date-based quote.",
    imageAlt: "A warmly lit mountain homestay among trees", features: ["Room pages", "Stay dates", "Direct booking"],
    collection: { slug: "rooms", label: "Rooms", intro: "Compare room sizes and choose where you’d like to stay.", items: [
      { slug: "ridge-room", title: "Ridge Room", category: "Couples", summary: "A double room with a ridge-facing window.", details: "A quiet upper-floor room with a double bed, a reading chair and breakfast included in the sample rate.", facts: ["Sleeps 2", "Breakfast included"], price: 3800 },
      { slug: "cedar-suite", title: "Cedar Suite", category: "Families", summary: "A suite with a separate seating area.", details: "A larger room with a double bed and sofa bed. The seating area opens towards the garden.", facts: ["Sleeps 3", "Separate sitting area"], price: 5600 },
      { slug: "garden-cabin", title: "Garden Cabin", category: "Couples", summary: "A private cabin beside the garden.", details: "A freestanding cabin with its own porch and a compact sitting space for early breakfasts.", facts: ["Sleeps 2", "Private porch"], price: 4700 },
    ] },
    about: { title: "Plan your stay", paragraphs: ["The fictional property sits outside central Kalimpong, with a garden and a breakfast room.", "Arrival instructions, parking and meal options are grouped here to support direct bookings."], facts: ["Check-in · 2 pm", "Check-out · 11 am"] },
    action: { slug: "booking", label: "Check stay dates", mode: "stay" },
  },
  {
    slug: "eastern-trails", name: "Eastern Trails", group: "Hospitality & travel", category: "Travel agency & tour operator",
    headline: "Take the long way through the hills.",
    description: "A tour website with itinerary pages, duration filters and trip enquiries.",
    imageAlt: "Green tea gardens on a hillside", features: ["Package filters", "Day-by-day itineraries", "Trip enquiries"],
    collection: { slug: "trips", label: "Find a trip", intro: "Choose a short escape or a slower circuit through the eastern hills.", items: [
      { slug: "darjeeling-weekend", title: "Darjeeling Weekend", category: "Short trips", summary: "Two days around town and the neighbouring tea slopes.", details: "Day 1 covers arrival and a town walk. Day 2 starts at a tea estate and ends with time for lunch and the return transfer.", facts: ["2 days", "Private trip enquiry"], price: 6900 },
      { slug: "sikkim-loop", title: "Sikkim Heritage Loop", category: "Multi-day tours", summary: "A five-day circuit from Gangtok into West Sikkim.", details: "Day 1 is for arrival. Days 2 and 3 cover Gangtok and a transfer west. Day 4 is for heritage stops, and day 5 is the return drive.", facts: ["5 days", "Request a custom departure"], price: 24900 },
      { slug: "tea-country", title: "Tea Country Drive", category: "Short trips", summary: "A one-day drive through tea country.", details: "Meet the driver in Siliguri, spend the late morning at an estate, and return after a stop for lunch.", facts: ["1 day", "Cab enquiry"], price: 3900 },
    ] },
    about: { title: "What your trip enquiry includes", paragraphs: ["Choose a package, departure date and group size so the fictional operator can price the right vehicle and itinerary.", "Package rates in this sample are indicative amounts per traveller."], facts: ["Private departures", "Trip and cab enquiries"] },
    action: { slug: "plan-trip", label: "Plan a trip", mode: "trip" },
  },
  {
    slug: "axleforge-supply", name: "AxleForge Supply", group: "Retail & wholesale", category: "B2B catalogue & wholesale",
    headline: "Find the part. Send the right spec.",
    description: "An industrial catalogue with part-number search, specification pages and quantity-based RFQs.",
    imageAlt: "Precision bearings and machined parts on a metal table", features: ["Part-number search", "Technical specifications", "Request for quote"],
    collection: { slug: "catalogue", label: "Catalogue", intro: "Search by part number, name or listed specification.", items: [
      { slug: "af-6205", title: "AF-6205 Shielded Bearing", category: "Bearings", summary: "General-purpose deep-groove bearing.", details: "A shielded bearing example for light industrial equipment. Match dimensions and operating requirements before requesting a quote.", facts: ["Part no. AF-6205", "25 × 52 × 15 mm", "Shielded steel"] },
      { slug: "af-hs40", title: "AF-HS40 Hydraulic Seal", category: "Seals", summary: "Sample nitrile rod seal for a 40 mm shaft.", details: "A replacement seal example with part dimensions and material listed as searchable specifications.", facts: ["Part no. AF-HS40", "40 mm shaft", "Nitrile"] },
      { slug: "af-ucp206", title: "AF-UCP206 Pillow Block", category: "Housings", summary: "Mounted bearing unit with a 30 mm bore.", details: "A two-bolt housing sample with dimensions and installation category available to the procurement team.", facts: ["Part no. AF-UCP206", "30 mm bore", "Cast iron housing"] },
    ] },
    about: { title: "Trade orders and sourcing", paragraphs: ["This sample illustrates a distributor catalogue where buyers enquire for price and stock.", "Each RFQ shows the exact part number and quantity so purchasing teams can share a specific request."], facts: ["Technical catalogue", "Trade quantities and quote enquiries"] },
    action: { slug: "rfq", label: "Request a quote", mode: "quote" },
  },
];

export function templateSitePath(slug: string, ...pages: string[]) {
  return ["/template-sites", slug, ...pages].join("/");
}
