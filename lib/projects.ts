export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  intro: string;
  role: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  focus: string;
  details: { number: string; title: string; copy: string }[];
};

export const projects: Project[] = [
  {
    slug: "conequiparts",
    name: "ConEquiparts",
    category: "B2B Parts Catalog & Web App",
    summary:
      "Searchable earthmoving spare parts catalog and B2B enquiry system with a custom admin panel.",
    intro:
      "ConEquiparts connects industrial buyers with construction and earthmoving equipment spare parts across India. Built as a fast, search-friendly B2B web platform, it combines structured catalog discovery, part-level pages, a direct enquiry flow, and a custom backend admin panel.",
    role: "Freelance full-stack build at Techno Imagine",
    liveUrl: "https://conequiparts.com/",
    image: "/client-work/conequiparts-hero.webp",
    imageAlt:
      "ConEquiparts B2B earthmoving spare parts catalog website built with Next.js",
    focus:
      "A fast B2B product catalog engineered to turn part searches into qualified sales enquiries.",
    details: [
      {
        number: "01",
        title: "Searchable B2B catalog",
        copy: "Buyers search directly by part name or category instead of guessing through generic contact forms, making large industrial inventories easy to navigate.",
      },
      {
        number: "02",
        title: "Structured product pages",
        copy: "Each spare part page presents clear specifications and context so procurement teams can verify compatibility and ask the right questions.",
      },
      {
        number: "03",
        title: "Context-rich enquiry flow",
        copy: "Enquiries carry exact product context straight into the sales workflow, supported by an admin dashboard for faster team follow-ups.",
      },
    ],
  },
  {
    slug: "online-parts",
    name: "Online Parts",
    category: "Spare Parts Search & Portal",
    summary:
      "Fast JCB spare-part discovery portal connecting part numbers and machine models to instant enquiries.",
    intro:
      "Online Parts serves contractors and fleet owners searching for genuine, OEM, and aftermarket JCB spare parts. The platform streamlines part-number search, machine-model browsing, and prefilled quote requests so buyers move from search to enquiry in seconds.",
    role: "Freelance web development at Techno Imagine",
    liveUrl: "https://onlineparts.shop/",
    image: "/client-work/online-parts-hero.webp",
    imageAlt:
      "Online Parts JCB backhoe loader spare parts discovery and enquiry website",
    focus:
      "Matching real buyer search habits—part numbers, machine models, and OEM grades—to frictionless quote requests.",
    details: [
      {
        number: "01",
        title: "Part-number & model search",
        copy: "Visitors search by part number, component name, or JCB machine model—matching the exact terms mechanics and buyers type into Google.",
      },
      {
        number: "02",
        title: "Genuine, OEM & aftermarket filters",
        copy: "Clear category pathways let buyers compare genuine, OEM, and aftermarket spares quickly on both mobile and desktop.",
      },
      {
        number: "03",
        title: "Prefilled quote requests",
        copy: "Selecting a part carries its details directly into the enquiry flow, cutting friction and giving the sales team actionable leads.",
      },
    ],
  },
  {
    slug: "shift-store",
    name: "Shift.Store",
    category: "Custom E-Commerce Storefront",
    summary:
      "Custom home & lifestyle e-commerce storefront with guest checkout, order tracking, and merchant workspace.",
    intro:
      "Shift.Store is a custom-engineered e-commerce storefront for home and lifestyle products. Designed and developed by AuraKode, it pairs a clean editorial shopping experience with fast product filtering, frictionless guest checkout, private order tracking, and a dedicated merchant admin panel.",
    role: "End-to-end AuraKode project",
    liveUrl: "https://shiftstore.in/",
    image: "/client-work/shiftstore-interior.webp",
    imageAlt:
      "Shift.Store custom home and lifestyle e-commerce website designed by AuraKode",
    focus:
      "An editorial online store backed by practical e-commerce architecture from product discovery to post-order tracking.",
    details: [
      {
        number: "01",
        title: "Fast product discovery",
        copy: "Category browsing, instant search, filters, and crisp product galleries help shoppers explore collections smoothly on Indian mobile networks.",
      },
      {
        number: "02",
        title: "Frictionless guest checkout",
        copy: "Shoppers can complete purchases without forced account creation, reducing cart abandonment while syncing orders cleanly to the backend.",
      },
      {
        number: "03",
        title: "Order tracking & merchant panel",
        copy: "Customers get private live order tracking, while the store owner manages inventory, pricing, and fulfillment from a dedicated workspace.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
