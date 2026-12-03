export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  problemSolved: string;
  benefits: string[];
  approach: string;
  deliverables: string[];
  technologies: string[];
  iconName:
    | "Code2"
    | "Globe"
    | "Smartphone"
    | "Building2"
    | "Layers"
    | "Sparkles"
    | "PenTool"
    | "Workflow"
    | "ShoppingBag"
    | "ShieldCheck";
}

export const services: ServiceItem[] = [
  {
    id: "custom-software-development",
    number: "01",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Purpose-built software tailored to how your business actually operates.",
    summary:
      "Bespoke applications engineered around your proprietary workflows when off-the-shelf tools force compromises.",
    problemSolved:
      "Off-the-shelf software often forces teams into rigid workarounds, disconnected spreadsheets, and expensive per-seat licensing for features they never use.",
    benefits: [
      "Software shaped around your exact operational rules and domain logic",
      "Full ownership of intellectual property and product roadmap",
      "Elimination of manual spreadsheet handoffs and duplicate data entry",
      "Clean architecture ready to evolve as business requirements expand",
    ],
    approach:
      "We map your real operational workflows first, isolate high-leverage automation points, and build modular software with strict type safety, automated test coverage, and clear documentation.",
    deliverables: [
      "Domain architecture & data model",
      "Modular application codebase",
      "Role-based access & audit logging",
      "Deployment pipeline & technical documentation",
    ],
    technologies: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Docker"],
    iconName: "Code2",
  },
  {
    id: "web-application-development",
    number: "02",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    tagline: "Fast, resilient browser-based platforms built for scale and daily usability.",
    summary:
      "High-performance client portals, internal dashboards, and full-stack web applications with modern UX and rock-solid engineering.",
    problemSolved:
      "Slow, fragmented legacy web tools frustrate users, introduce errors across browsers, and create bottlenecks for teams working across locations.",
    benefits: [
      "Responsive performance across desktop, tablet, and mobile browsers",
      "Strong SEO and fast initial load times for customer-facing portals",
      "Real-time updates, structured filtering, and intuitive data visualization",
      "Accessible, WCAG-conscious interfaces that reduce support overhead",
    ],
    approach:
      "We build on modern server-rendered and edge-ready React/Next.js architectures with clean state boundaries, optimized asset delivery, and secure API layers.",
    deliverables: [
      "Responsive full-stack web application",
      "Reusable UI component library",
      "Authentication & session security",
      "Performance & Core Web Vitals optimization",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST / GraphQL"],
    iconName: "Globe",
  },
  {
    id: "mobile-application-development",
    number: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    tagline: "Polished iOS and Android experiences built for reliability on the move.",
    summary:
      "Cross-platform and mobile-first applications designed for customer engagement, field operations, and real-time business access.",
    problemSolved:
      "Desktop-only systems leave field staff, delivery teams, and mobile-first customers disconnected from live updates and quick self-service actions.",
    benefits: [
      "Unified codebase efficiency across iOS and Android without sacrificing feel",
      "Offline-tolerant workflows and reliable background synchronization",
      "Push notifications, camera/scanner integration, and biometric sign-in",
      "Consistent user experience aligned with your web platform",
    ],
    approach:
      "We design thumb-friendly mobile flows first, share business validation and API contracts with your web backend, and test rigorously across device viewports and network conditions.",
    deliverables: [
      "iOS & Android application builds",
      "Mobile API & push notification setup",
      "Offline caching & sync strategy",
      "App Store & Play Store release readiness",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "REST APIs", "Push Services"],
    iconName: "Smartphone",
  },
  {
    id: "business-management-systems",
    number: "04",
    title: "Business Management Systems (ERP, CRM, POS)",
    shortTitle: "ERP, CRM & POS",
    tagline: "Unified operational control across inventory, sales, finance, and customer relationships.",
    summary:
      "Custom ERP, CRM, and point-of-sale platforms that consolidate disconnected tools into one source of operational truth.",
    problemSolved:
      "Growing businesses lose visibility and revenue when inventory, invoicing, customer history, and branch sales live in separate, out-of-sync tools.",
    benefits: [
      "Real-time visibility into stock levels, cash flow, and order fulfillment",
      "Centralized customer records, follow-ups, and pipeline accountability",
      "Fast, low-friction POS and billing workflows for front-desk staff",
      "Granular permissions and multi-branch reporting from one dashboard",
    ],
    approach:
      "We model accounting-safe transactions, idempotent stock movements, and clear audit trails so operational data stays accurate even during high-volume periods.",
    deliverables: [
      "Custom ERP / CRM / POS modules",
      "Inventory, billing & ledger workflows",
      "Multi-role staff permission matrix",
      "Executive KPI & exportable reporting",
    ],
    technologies: ["PostgreSQL", "Next.js", "Node.js", "Prisma", "Redis"],
    iconName: "Building2",
  },
  {
    id: "saas-product-development",
    number: "05",
    title: "SaaS Product Development",
    shortTitle: "SaaS Products",
    tagline: "From validated MVP to multi-tenant cloud software ready for recurring growth.",
    summary:
      "End-to-end engineering for founders and organizations launching subscription software products built to scale.",
    problemSolved:
      "Rushed MVPs often collapse under multi-tenant complexity, billing edge cases, and onboarding friction right when early traction begins.",
    benefits: [
      "Clean multi-tenant data isolation and workspace permissions from day one",
      "Subscription billing, seat management, and usage-tier enforcement",
      "Frictionless self-serve onboarding and admin controls",
      "Pragmatic MVP scoping that gets your product to market without technical debt traps",
    ],
    approach:
      "We pair product strategy with solid SaaS foundations—tenant isolation, billing webhooks, role models, and observability—so you launch fast and iterate cleanly.",
    deliverables: [
      "Multi-tenant SaaS architecture",
      "Subscription & billing integration",
      "Tenant onboarding & admin portal",
      "Usage analytics & health monitoring",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Cloud Hosting"],
    iconName: "Layers",
  },
  {
    id: "ai-integration-and-automation",
    number: "06",
    title: "AI Integration and Automation",
    shortTitle: "AI & Automation",
    tagline: "Practical AI workflows that automate repetitive work and surface reliable answers.",
    summary:
      "Targeted LLM, document intelligence, and workflow automation embedded safely into your existing software systems.",
    problemSolved:
      "Teams spend hours sorting tickets, extracting data from PDFs/invoices, and searching scattered internal documentation manually.",
    benefits: [
      "Automated document parsing, classification, and structured data extraction",
      "Context-aware internal knowledge search grounded in your own data",
      "Human-in-the-loop review queues to maintain accuracy and trust",
      "Measurable time savings across support, operations, and back-office teams",
    ],
    approach:
      "We avoid AI gimmicks and focus on deterministic guardrails, retrieval grounding, structured outputs, cost controls, and clear evaluation criteria.",
    deliverables: [
      "AI workflow & prompt/retrieval pipeline",
      "Document extraction & automation jobs",
      "Guardrails, fallback & audit logging",
      "Human review & approval interface",
    ],
    technologies: ["TypeScript", "Python", "OpenAI / Gemini APIs", "Vector Search", "Queues"],
    iconName: "Sparkles",
  },
  {
    id: "ui-ux-design",
    number: "07",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    tagline: "Clear, human-centered digital product design backed by reusable design systems.",
    summary:
      "Research-informed information architecture, wireframes, interactive prototypes, and high-craft visual design systems.",
    problemSolved:
      "Complex software fails when users feel overwhelmed by cluttered screens, inconsistent patterns, and unclear navigation.",
    benefits: [
      "Faster user onboarding and fewer operational errors",
      "Consistent visual language and reusable component tokens",
      "Early prototype validation before engineering hours are spent",
      "Modern, credible brand presentation that builds customer confidence",
    ],
    approach:
      "We start with user journeys and task hierarchies, refine interaction flows in interactive prototypes, and deliver developer-ready design tokens and components.",
    deliverables: [
      "User flows & information architecture",
      "Interactive Figma / web prototypes",
      "Design tokens & component specifications",
      "Accessibility & responsive layout audit",
    ],
    technologies: ["Figma", "Design Systems", "Tailwind Tokens", "WCAG AA", "Prototyping"],
    iconName: "PenTool",
  },
  {
    id: "api-development-and-system-integration",
    number: "08",
    title: "API Development and System Integration",
    shortTitle: "APIs & Integration",
    tagline: "Reliable bridges connecting your core applications, partners, and payment gateways.",
    summary:
      "Secure REST/webhook architectures and third-party integrations that keep data synchronized across your ecosystem.",
    problemSolved:
      "Disconnected CRMs, accounting software, payment processors, and shipping tools create blind spots and brittle manual CSV imports.",
    benefits: [
      "Automated real-time or scheduled synchronization between critical systems",
      "Resilient retry queues, dead-letter handling, and idempotent webhooks",
      "Clean, documented APIs ready for partners, mobile apps, and internal teams",
      "Reduced operational risk during third-party platform upgrades",
    ],
    approach:
      "We design contract-first APIs with schema validation, rate limiting, structured error responses, and observability so integrations fail safely and recover automatically.",
    deliverables: [
      "REST / GraphQL API services",
      "Webhook & event sync workers",
      "OpenAPI / developer documentation",
      "Integration monitoring & retry tooling",
    ],
    technologies: ["Node.js", "TypeScript", "OpenAPI", "Webhooks", "Redis / Queues"],
    iconName: "Workflow",
  },
  {
    id: "ecommerce-solutions",
    number: "09",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce",
    tagline: "High-converting digital storefronts and B2B ordering portals engineered for speed.",
    summary:
      "Custom online stores, B2B wholesale portals, checkout flows, and inventory-synced commerce architectures.",
    problemSolved:
      "Generic storefront templates struggle with custom pricing tiers, complex product variants, slow mobile checkouts, and ERP stock synchronization.",
    benefits: [
      "Fast page loads and streamlined checkout experiences that reduce drop-off",
      "Support for B2B tier pricing, bulk ordering, and custom catalog rules",
      "Seamless payment gateway, tax, and shipping carrier integration",
      "Synchronized catalog, order, and inventory data with your back office",
    ],
    approach:
      "We optimize the entire purchasing path—from fast catalog discovery and search to fault-tolerant checkout and order fulfillment automation.",
    deliverables: [
      "Custom storefront or B2B portal",
      "Payment & shipping integrations",
      "Order & inventory management sync",
      "SEO-structured catalog pages",
    ],
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Headless Commerce"],
    iconName: "ShoppingBag",
  },
  {
    id: "software-maintenance-and-support",
    number: "10",
    title: "Software Maintenance and Support",
    shortTitle: "Maintenance & Support",
    tagline: "Dependable stewardship that keeps mission-critical software secure, fast, and current.",
    summary:
      "Ongoing monitoring, dependency upgrades, bug resolution, performance tuning, and iterative feature enhancements.",
    problemSolved:
      "Software degrades over time when dependencies go unpatched, servers aren't monitored, and original developers move on without clear handover.",
    benefits: [
      "Proactive security patching, dependency hygiene, and uptime monitoring",
      "Predictable support capacity for fixes and continuous improvements",
      "Performance profiling and database optimization as data scales",
      "Peace of mind knowing an engineering team owns your system's health",
    ],
    approach:
      "We begin with a structured codebase and infrastructure health audit, establish automated alerts and backups, and operate with clear SLAs and release hygiene.",
    deliverables: [
      "Codebase & security health audit",
      "Dependency & framework upgrades",
      "Error tracking & uptime alerting",
      "Ongoing feature & optimization sprints",
    ],
    technologies: ["Observability", "CI/CD", "Automated Testing", "Cloud Ops", "Security Audits"],
    iconName: "ShieldCheck",
  },
];
