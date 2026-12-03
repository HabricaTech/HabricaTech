export const siteConfig = {
  name: "Habrica Tech",
  tagline: "Software Development & Digital Solutions",
  positioning:
    "A technology partner that transforms business challenges into practical, scalable, and reliable software solutions.",
  email: "hello@habricatech.com",
  location: "Remote-First Engineering Studio · Serving Clients Globally",
  availability: "Accepting new project partnerships",
  responseTime: "Within 1 business day",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  processSteps: [
    {
      step: "01",
      title: "Discover",
      description:
        "Understand the business, operational bottlenecks, user workflows, and core commercial objectives.",
      deliverable: "Discovery brief & technical audit",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "Define scope, system requirements, data models, and the right technical architecture before writing code.",
      deliverable: "Architecture spec & delivery roadmap",
    },
    {
      step: "03",
      title: "Design",
      description:
        "Create intuitive, accessible user experiences and cohesive component systems validated against real tasks.",
      deliverable: "Interactive prototypes & UI system",
    },
    {
      step: "04",
      title: "Develop",
      description:
        "Build reliable, maintainable, and scalable software through structured sprints, code review, and automated checks.",
      deliverable: "Production-grade codebase & APIs",
    },
    {
      step: "05",
      title: "Deliver",
      description:
        "Test thoroughly, deploy smoothly into production, monitor performance, and continuously improve.",
      deliverable: "Deployment, telemetry & ongoing care",
    },
  ],
  whyHabrica: [
    {
      number: "01",
      title: "Business-Focused Development",
      description:
        "Every technical decision is anchored to measurable business utility—reducing manual friction, protecting margins, and accelerating execution.",
    },
    {
      number: "02",
      title: "Modern & Scalable Architecture",
      description:
        "Clean, modular foundations designed to handle growing data volumes, integrations, and new product lines without costly rewrites.",
    },
    {
      number: "03",
      title: "User-Centered Design",
      description:
        "Interfaces crafted for clarity and speed so internal teams and end customers adopt your software without steep training curves.",
    },
    {
      number: "04",
      title: "Reliable Delivery",
      description:
        "Transparent milestones, disciplined engineering practices, and clear communication from initial discovery through production launch.",
    },
    {
      number: "05",
      title: "Long-Term Technical Partnership",
      description:
        "We stay invested beyond launch—supporting enhancements, system evolution, security updates, and infrastructure resilience.",
    },
  ],
} as const;
