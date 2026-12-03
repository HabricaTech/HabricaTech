export type ProjectCategory =
  | "SaaS"
  | "Business Systems"
  | "Web & E-commerce"
  | "Mobile"
  | "AI & Automation";

export type ProjectPreviewVariant =
  | "nexus-erp"
  | "verve-saas"
  | "meridian-ai"
  | "cartflow-b2b"
  | "fieldpulse-mobile";

export interface ProjectItem {
  slug: string;
  name: string;
  category: ProjectCategory;
  projectTypeLabel: string;
  featured: boolean;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  previewVariant: ProjectPreviewVariant;
  previewSummary: {
    moduleLabel: string;
    primaryMetricLabel: string;
    primaryMetricValue: string;
    secondaryMetricLabel: string;
    secondaryMetricValue: string;
  };
  architectureHighlights: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

/**
 * Portfolio catalog.
 * Note: To expand the portfolio with a newly completed project, append a new ProjectItem
 * object below and add or reuse a previewVariant in ProjectMockup.tsx.
 * All showcase entries below are internal reference builds and demonstration architectures;
 * none are attributed to external client companies.
 */
export const projects: ProjectItem[] = [
  {
    slug: "nexus-ops-erp",
    name: "NexusOps ERP & Inventory Suite",
    category: "Business Systems",
    projectTypeLabel: "Reference Architecture · Internal Build",
    featured: true,
    overview:
      "A unified multi-warehouse operations, procurement, and POS ledger platform designed for distribution and retail teams outgrowing disconnected spreadsheets.",
    problem:
      "Multi-location businesses frequently struggle with stock discrepancies, delayed purchase approvals, and manual end-of-day reconciliation between sales desks and warehouses.",
    solution:
      "We engineered an event-driven inventory and order ledger with atomic stock reservations, barcode-ready receiving workflows, automated reorder alerts, and branch-level financial summaries.",
    features: [
      "Real-time multi-warehouse stock ledger with movement audit logs",
      "Purchase order lifecycle from vendor RFQ to goods receipt",
      "Fast keyboard-first POS and invoice generation interface",
      "Role-based branch permissions and exportable margin reports",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    previewVariant: "nexus-erp",
    previewSummary: {
      moduleLabel: "Warehouse & Ledger Core",
      primaryMetricLabel: "Stock Ledger Integrity",
      primaryMetricValue: "Atomic Tx",
      secondaryMetricLabel: "Multi-Branch Sync",
      secondaryMetricValue: "Real-Time",
    },
    architectureHighlights: [
      "Idempotent stock adjustment transactions prevent race conditions during concurrent POS checkouts.",
      "Modular schema supports multiple tax rules, unit conversions, and branch pricing.",
    ],
    liveDemoUrl: "/work/nexus-ops-erp#interactive-preview",
  },
  {
    slug: "verve-billing-saas",
    name: "VerveFlow Multi-Tenant SaaS Platform",
    category: "SaaS",
    projectTypeLabel: "Reference SaaS Blueprint · Internal Build",
    featured: true,
    overview:
      "A multi-tenant B2B workspace and subscription management platform showcasing organization isolation, metered usage tracking, and self-serve customer administration.",
    problem:
      "Early-stage SaaS teams lose months rebuilding workspace permissions, invitation flows, usage quotas, and webhook-safe subscription states from scratch.",
    solution:
      "We designed a clean multi-tenant foundation featuring scoped RBAC, automated billing state reconciliation, team onboarding flows, and an executive tenant health console.",
    features: [
      "Organization-scoped workspaces with granular member roles",
      "Subscription tier enforcement and metered API usage tracking",
      "Self-serve team invitations, audit trail, and SSO-ready auth",
      "Webhook-safe billing sync with automated invoice history",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe API"],
    previewVariant: "verve-saas",
    previewSummary: {
      moduleLabel: "Tenant & Billing Engine",
      primaryMetricLabel: "Isolation Model",
      primaryMetricValue: "Scoped RBAC",
      secondaryMetricLabel: "Billing Sync",
      secondaryMetricValue: "Webhook-Safe",
    },
    architectureHighlights: [
      "Strict tenant-context guards at the data-access boundary prevent cross-workspace leakage.",
      "Event queue isolates subscription webhook processing from user-facing latency.",
    ],
    liveDemoUrl: "/work/verve-billing-saas#interactive-preview",
  },
  {
    slug: "meridian-doc-intelligence",
    name: "Meridian Document & Workflow AI",
    category: "AI & Automation",
    projectTypeLabel: "AI Reference Build · Internal Build",
    featured: true,
    overview:
      "An operational document intake and human-in-the-loop verification workbench that extracts structured line items from invoices, bills of lading, and vendor PDFs.",
    problem:
      "Operations teams waste hours manually keying supplier invoices and compliance forms into ERP systems, introducing costly transcription mistakes.",
    solution:
      "We built an automated extraction pipeline that parses incoming PDFs into strict JSON schemas, flags low-confidence fields for rapid human verification, and pushes approved records via API.",
    features: [
      "Structured schema extraction with per-field confidence indicators",
      "Side-by-side document viewer and keyboard-assisted review queue",
      "Automated vendor matching and duplicate invoice detection",
      "Webhook and ERP API export with full approval audit history",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "LLM Structured Outputs", "PostgreSQL"],
    previewVariant: "meridian-ai",
    previewSummary: {
      moduleLabel: "Extraction & Review Queue",
      primaryMetricLabel: "Output Validation",
      primaryMetricValue: "Strict Schema",
      secondaryMetricLabel: "Verification Flow",
      secondaryMetricValue: "Human-in-Loop",
    },
    architectureHighlights: [
      "Deterministic schema validation rejects malformed model responses before reaching operators.",
      "Confidence thresholds route straightforward documents straight through while queuing edge cases.",
    ],
    liveDemoUrl: "/work/meridian-doc-intelligence#interactive-preview",
  },
  {
    slug: "cartflow-b2b-commerce",
    name: "CartFlow B2B Wholesale Portal",
    category: "Web & E-commerce",
    projectTypeLabel: "Commerce Reference Build · Internal Build",
    featured: false,
    overview:
      "A high-speed B2B ordering portal built for wholesalers requiring contract-specific pricing, bulk SKU matrix ordering, and net-terms checkout.",
    problem:
      "Standard retail storefronts break down when wholesale buyers need rapid SKU-code entry, volume tier pricing, and credit-limit approvals rather than consumer browsing.",
    solution:
      "We crafted a streamlined ordering experience featuring quick CSV/SKU bulk entry, customer-specific price books, live stock availability, and recurring order templates.",
    features: [
      "Customer-tier contract pricing and volume discount engine",
      "Quick bulk SKU order pad and CSV order upload",
      "Saved recurring order templates for repeat buyers",
      "Credit-terms checkout and automated PDF order confirmations",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "REST APIs"],
    previewVariant: "cartflow-b2b",
    previewSummary: {
      moduleLabel: "Wholesale Ordering Portal",
      primaryMetricLabel: "Catalog Speed",
      primaryMetricValue: "Edge-Cached",
      secondaryMetricLabel: "Checkout Mode",
      secondaryMetricValue: "Net Terms + Card",
    },
    architectureHighlights: [
      "Separates public catalog caching from authenticated account-specific price resolution.",
      "Draft order persistence allows multi-buyer teams to collaborate before submitting.",
    ],
    liveDemoUrl: "/work/cartflow-b2b-commerce#interactive-preview",
  },
  {
    slug: "fieldpulse-dispatch-mobile",
    name: "FieldPulse Service & Dispatch App",
    category: "Mobile",
    projectTypeLabel: "Mobile Reference Build · Internal Build",
    featured: false,
    overview:
      "A cross-platform field technician mobile companion and dispatch console engineered for reliable job checklists, offline capture, and digital customer sign-off.",
    problem:
      "Service technicians working in basements or low-connectivity sites lose progress with web-only forms and rely on paper sign-off sheets that delay invoicing.",
    solution:
      "We designed an offline-first mobile interface paired with a live dispatch board, enabling local checklist storage, photo attachments, digital signatures, and automatic sync on reconnect.",
    features: [
      "Offline-resilient job queue with automatic background sync",
      "Guided inspection checklists and photo evidence capture",
      "On-device digital signature capture for instant job completion",
      "Real-time dispatch board and technician route status updates",
    ],
    technologies: ["React Native", "TypeScript", "Next.js", "SQLite Sync", "Node.js"],
    previewVariant: "fieldpulse-mobile",
    previewSummary: {
      moduleLabel: "Mobile Field Companion",
      primaryMetricLabel: "Connectivity",
      primaryMetricValue: "Offline-First",
      secondaryMetricLabel: "Platforms",
      secondaryMetricValue: "iOS & Android",
    },
    architectureHighlights: [
      "Optimistic local mutations queue safely and resolve conflicts cleanly upon network recovery.",
      "Shared TypeScript contracts keep mobile payloads and dispatch backend synchronized.",
    ],
    liveDemoUrl: "/work/fieldpulse-dispatch-mobile#interactive-preview",
  },
];

export const projectCategories: ProjectCategory[] = [
  "SaaS",
  "Business Systems",
  "Web & E-commerce",
  "Mobile",
  "AI & Automation",
];
