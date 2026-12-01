export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  specialty: string;
  tags: string[];
  initials: string;
  photo?: string; // Drop in "/team/name.jpg" later — fits automatically
}

// Placeholder team data — swap with real names, roles, and photos when ready
export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    index: "01",
    name: "Amalendu Pandey",
    role: "Founder & Lead Solutions Architect",
    department: "LEADERSHIP & ARCHITECTURE",
    specialty:
      "Leads technical architecture, Next.js web platforms, custom business software, and search-ready engineering for clients across Siliguri, North Bengal, and India.",
    tags: ["Next.js", "Business Systems", "Technical SEO"],
    initials: "AP",
  },
  {
    id: "member-2",
    index: "02",
    name: "Tausifa Faizi",
    role: "Brand & Content Strategist",
    department: "STRATEGY",
    specialty:
      "Shapes brand positioning, website messaging, and content systems that turn cold visitors into qualified leads.",
    tags: ["Brand Voice", "Copywriting"],
    initials: "TF",
  },
  {
    id: "member-3",
    index: "03",
    name: "Bhaskar Biswas",
    role: "Senior UI/UX Designer",
    department: "DESIGN",
    specialty:
      "Crafts visual identities, responsive web layouts, and high-converting storefront interfaces.",
    tags: ["UI/UX", "Brand Identity"],
    initials: "BB",
  },
  {
    id: "member-4",
    index: "04",
    name: "Abhishek Roy",
    role: "Frontend Engineer",
    department: "ENGINEERING",
    specialty:
      "Builds fast, accessible React and Next.js interfaces tuned for mobile speed and Core Web Vitals.",
    tags: ["React", "Performance"],
    initials: "AR",
  },
  {
    id: "member-5",
    index: "05",
    name: "Masif Ali",
    role: "Backend & Systems Engineer",
    department: "SYSTEMS",
    specialty:
      "Engineers APIs, e-commerce catalogs, databases, and custom internal billing or workflow tools.",
    tags: ["APIs", "Databases"],
    initials: "MA",
  },
  {
    id: "member-6",
    index: "06",
    name: "Sandeep Malakar",
    role: "Technical SEO Specialist",
    department: "GROWTH & SEO",
    specialty:
      "Drives organic Google rankings, structured schema, and Google Business Profile visibility without paid ads.",
    tags: ["Local SEO", "Analytics"],
    initials: "SM",
  },
  {
    id: "member-7",
    index: "07",
    name: "Abhinav Dutta",
    role: "Project & Client Coordinator",
    department: "DELIVERY",
    specialty:
      "Manages milestone planning, QA reviews, and smooth launch handovers from Siliguri to remote clients.",
    tags: ["Milestones", "QA & Launch"],
    initials: "AD",
  },
];
