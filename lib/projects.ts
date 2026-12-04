import type { ServiceDemo } from "./service-demos";

export type Project = {
  slug: string;
  name: string;
  category: string;
  demo: ServiceDemo["id"];
  summary: string;
  challenge: string;
  approach: string;
  role: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  details: { number: string; title: string; copy: string }[];
};

export const projects: Project[] = [
  {
    slug: "conequiparts",
    name: "ConEquiparts",
    category: "B2B Parts Catalog & Web App",
    demo: "software",
    summary:
      "Searchable earthmoving spare parts catalog and B2B enquiry system with a custom admin panel.",
    challenge:
      "Procurement teams looking for construction and earthmoving spares needed a way to find the right part in a large catalog, check its specifications, and ask about that part directly.",
    approach:
      "The Next.js build organized the inventory into searchable categories and dedicated part pages. The enquiry flow carried the selected part into the request, and a custom admin panel supported sales follow-up.",
    role: "Freelance full-stack build at Techno Imagine",
    liveUrl: "https://conequiparts.com/",
    image: "/client-work/conequiparts-hero.webp",
    imageAlt:
      "Earthmoving equipment loading rock in a quarry, from the ConEquiparts project",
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
    demo: "seo",
    summary:
      "Fast JCB spare-part discovery portal connecting part numbers and machine models to instant enquiries.",
    challenge:
      "Contractors and fleet owners look for JCB spares using different identifiers. Some have a part number, while others know the machine model or only the component name. They also need to distinguish between genuine, OEM, and aftermarket options.",
    approach:
      "The portal organized product discovery around those search terms and part categories. Once a buyer selected a part, its details carried through to the quote request.",
    role: "Freelance web development at Techno Imagine",
    liveUrl: "https://onlineparts.shop/",
    image: "/client-work/online-parts-hero.webp",
    imageAlt:
      "Yellow backhoe loader on a construction site, from the Online Parts project",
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
    demo: "shop",
    summary:
      "Custom home & lifestyle e-commerce storefront with guest checkout, order tracking, and merchant workspace.",
    challenge:
      "A home and lifestyle storefront needed to make product collections easy to explore and orders easy to place and track. The store owner also needed a workspace for managing inventory, pricing, and fulfilment.",
    approach:
      "AuraKode designed and developed a storefront with searchable collections, filters, and product galleries. Guest checkout and private order tracking covered the customer journey, while a dedicated merchant workspace handled store operations.",
    role: "End-to-end AuraKode project",
    liveUrl: "https://shiftstore.in/",
    image: "/client-work/shiftstore-interior.webp",
    imageAlt:
      "Living room with a rattan sideboard, lounge chair, and indoor plants, from the Shift.Store project",
    details: [
      {
        number: "01",
        title: "Fast product discovery",
        copy: "Category browsing, instant search, filters, and crisp product galleries help shoppers explore collections smoothly on Indian mobile networks.",
      },
      {
        number: "02",
        title: "Frictionless guest checkout",
        copy: "Shoppers can complete their purchase as guests, and the order appears in the merchant workspace for fulfilment.",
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
