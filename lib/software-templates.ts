import { websiteTemplatesPath } from "./website-templates";

export const softwareDesignPath = "/services/custom-software-west-bengal";
export const softwareGroup = "Custom software";

export const softwareTemplates = [
  {
    slug: "pipeline-crm", name: "Pipeline CRM", group: softwareGroup, category: "Custom sales CRM",
    headline: "Sales pipeline", description: "Create deals, move them through the pipeline and keep a follow-up history.",
    features: ["Pipeline board", "Deal editor", "Activity history"], kind: "crm", accent: "#432fe3",
  },
  {
    slug: "stockroom-inventory", name: "Stockroom", group: softwareGroup, category: "Inventory management",
    headline: "Inventory", description: "Receive and issue stock, track reorder thresholds and look up movement history.",
    features: ["SKU search", "Stock adjustments", "Low-stock alerts"], kind: "inventory", accent: "#076b61",
  },
  {
    slug: "dispatch-operations", name: "Dispatch Desk", group: softwareGroup, category: "Operations dashboard",
    headline: "Dispatch queue", description: "Assign jobs, advance delivery status and find work that still needs an owner.",
    features: ["Assignments", "Status workflow", "Queue filters"], kind: "operations", accent: "#984c12",
  },
  {
    slug: "client-review-portal", name: "Review Room", group: softwareGroup, category: "Client approval portal",
    headline: "Review centre", description: "Review deliverables, request revisions with feedback and track the approval timeline.",
    features: ["Approval queue", "Revision notes", "Decision history"], kind: "portal", accent: "#8e326c",
  },
  {
    slug: "ledger-reconciliation", name: "Ledger Match", group: softwareGroup, category: "Payment reconciliation",
    headline: "Reconciliation", description: "Match sample bank entries against invoices, review differences and undo matches.",
    features: ["Invoice matching", "Amount validation", "Audit history"], kind: "ledger", accent: "#13578d",
  },
] as const;

export type SoftwareTemplate = (typeof softwareTemplates)[number];
export const softwareGalleryPath = `${websiteTemplatesPath}#custom-apps`;
