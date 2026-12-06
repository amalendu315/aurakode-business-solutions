export const brandDesigns = {
  "willow-dental": { variant: "clinic", eyebrow: "Family dentistry · New patients welcome", subtitle: "Get to know the practice, choose your appointment type and find out what to bring.", primary: "Plan your visit", proof: ["Routine care", "Consultation appointments", "Reception follow-up"] },
  "forma-interiors": { variant: "folio", eyebrow: "Residential interiors · Renovation · Space planning", subtitle: "Explore three residential concepts, from an open-plan apartment to a home built around a courtyard.", primary: "Explore projects", proof: ["Space planning", "Materials & finishes", "Furniture & styling"] },
  "steadfast-home": { variant: "trade", eyebrow: "Carpentry, renovation and repair · Siliguri", subtitle: "Check your service area, see what each job covers and request a site visit with the right details.", primary: "Check your area", proof: ["Written scope", "Scheduled site visits", "Local coverage"] },
  "meridian-engineering": { variant: "corporate", eyebrow: "Engineering advisory & project delivery", subtitle: "Technical reviews, commissioning support and asset planning for project owners and operators.", primary: "Explore capabilities", proof: ["Design assurance", "Commissioning", "Asset planning"] },
  "fieldwork-academy": { variant: "school", eyebrow: "Design, development & photography", subtitle: "Find a practical course with time for studio work and feedback on what you make.", primary: "Find a course", proof: ["Small cohorts", "Curriculum previews", "Practical projects"] },
  "slowbrew-sessions": { variant: "event", eyebrow: "Coffee workshops & tastings · Siliguri", subtitle: "Build a Saturday around a hands-on brew, a guided tasting or time at the open bar.", primary: "See the schedule", proof: ["10:00 Workshop", "12:30 Tasting", "15:00 Open brew bar"] },
  "ridge-journal": { variant: "journal", eyebrow: "Independent writing from the eastern hills", subtitle: "Dispatches on places, people and everyday work, written for a slower read.", primary: "Read the latest issue", proof: ["Places", "People", "Field notes"] },
  "loon-tea": { variant: "store", eyebrow: "Loose-leaf tea · Darjeeling", subtitle: "Find a tea by taste and pack size, then build a basket for delivery or pickup.", primary: "Shop the collection", proof: ["Loose-leaf tea", "Tasting sets", "Sample guest checkout"] },
  "cedar-ridge-stay": { variant: "stay", eyebrow: "A hillside stay · Kalimpong", subtitle: "Compare a ridge-facing room, a cedar suite and a private garden cabin. Check an estimate for your dates.", primary: "Compare rooms", proof: ["Breakfast included on selected rooms", "Private garden", "Direct stay estimate"] },
  "eastern-trails": { variant: "travel", eyebrow: "Private tours · Darjeeling & Sikkim", subtitle: "Pick the time you have, explore a day-by-day route and estimate a trip for your group.", primary: "Find a route", proof: ["1-day drives", "Weekend escapes", "5-day circuits"] },
  "axleforge-supply": { variant: "catalogue", eyebrow: "Industrial parts & trade enquiries", subtitle: "Search by part number, compare technical details and request a quote with the exact item attached.", primary: "Open the catalogue", proof: ["Technical specifications", "Part comparison", "Quantity-based RFQs"] },
} as const;

export function brandFor(slug: string) {
  return brandDesigns[slug as keyof typeof brandDesigns];
}
