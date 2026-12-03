import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/ProjectMockup";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn, StaggerItem, StaggerList } from "@/components/MotionPrimitives";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Habrica Tech — Building Digital Solutions That Move Businesses Forward",
  description:
    "We design, develop, and deliver innovative software solutions that help businesses streamline operations, improve customer experiences, and unlock new opportunities.",
};

const homeServices = [
  {
    id: services[0].id,
    title: "Custom Software",
    line: "Built around your workflows.",
    iconName: services[0].iconName,
  },
  {
    id: services[1].id,
    title: "Web Applications",
    line: "Fast, scalable browser platforms.",
    iconName: services[1].iconName,
  },
  {
    id: services[2].id,
    title: "Mobile Apps",
    line: "Clean iOS & Android experiences.",
    iconName: services[2].iconName,
  },
  {
    id: services[3].id,
    title: "ERP, CRM & POS",
    line: "Unified operations in one place.",
    iconName: services[3].iconName,
  },
  {
    id: services[4].id,
    title: "SaaS Products",
    line: "Multi-tenant cloud software.",
    iconName: services[4].iconName,
  },
  {
    id: services[5].id,
    title: "AI & Automation",
    line: "Practical workflow automation.",
    iconName: services[5].iconName,
  },
];

const whyItems = [
  {
    number: "01",
    title: "Business-focused development",
    line: "Built for measurable operational value.",
  },
  {
    number: "02",
    title: "Modern and scalable architecture",
    line: "Clean foundations ready to grow.",
  },
  {
    number: "03",
    title: "User-centered design",
    line: "Intuitive interfaces people adopt fast.",
  },
  {
    number: "04",
    title: "Reliable delivery",
    line: "Clear milestones from start to launch.",
  },
  {
    number: "05",
    title: "Long-term technical partnership",
    line: "Ongoing support beyond release.",
  },
];

const processItems = [
  { step: "01", title: "Discover", line: "Understand your business and challenges." },
  { step: "02", title: "Plan", line: "Define scope and technical approach." },
  { step: "03", title: "Design", line: "Create intuitive user experiences." },
  { step: "04", title: "Develop", line: "Build reliable, scalable software." },
  { step: "05", title: "Deliver", line: "Test, deploy, and continuously improve." },
];

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white pb-24 pt-24 dark:bg-black lg:pb-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="hero-grid-fade pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0F6863]/25 bg-[#0F6863]/8 px-4 py-1.5 text-xs font-medium text-[#0F6863] backdrop-blur-sm dark:border-[#0F6863]/40 dark:bg-[#0F6863]/15 dark:text-[#35b8b0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F6863] dark:bg-[#35b8b0]" />
            Software Development &amp; Digital Solutions
          </div>

          <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-6xl lg:text-[4.15rem]">
            Building Digital Solutions That{" "}
            <span className="text-[#0F6863] dark:text-[#2bb3aa]">
              Move Businesses Forward.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
            We design, develop, and deliver innovative software solutions that
            help businesses streamline operations, improve customer experiences,
            and unlock new opportunities.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F6863] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0F6863]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0c5450] hover:shadow-xl hover:shadow-[#0F6863]/30"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center rounded-xl border border-neutral-200 bg-white/90 px-6 py-3.5 text-sm font-medium text-neutral-950 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#0F6863] hover:text-[#0F6863] dark:border-neutral-800 dark:bg-neutral-950/90 dark:text-white dark:hover:border-[#0F6863] dark:hover:text-[#35b8b0]"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-t border-neutral-200/80 bg-white py-20 dark:border-neutral-900 dark:bg-black lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863] dark:text-[#2bb3aa]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                What we build
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F6863] transition-colors hover:underline dark:text-[#35b8b0]"
            >
              All 10 services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </FadeIn>

          <StaggerList className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-800 dark:shadow-none sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((item) => (
              <StaggerItem
                key={item.id}
                className="bg-white dark:bg-black"
              >
                <Link
                  href={`/services#${item.id}`}
                  className="group flex h-full items-start justify-between p-7 transition-colors hover:bg-neutral-50/90 dark:hover:bg-neutral-950"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F6863]/20 bg-[#0F6863]/8 text-[#0F6863] transition-colors group-hover:bg-[#0F6863] group-hover:text-white dark:border-[#0F6863]/30 dark:bg-[#0F6863]/15 dark:text-[#35b8b0]">
                      <ServiceIcon name={item.iconName} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                        {item.line}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F6863] dark:group-hover:text-[#35b8b0]" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-20 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863] dark:text-[#2bb3aa]">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Featured projects
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F6863] transition-colors hover:underline dark:text-[#35b8b0]"
            >
              Explore portfolio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </FadeIn>

          <StaggerList className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F6863]/50 hover:shadow-[0_14px_34px_rgba(15,104,99,0.08)] dark:border-neutral-800 dark:bg-black dark:shadow-none dark:hover:border-[#0F6863]/60"
                >
                  <ProjectMockup
                    variant={project.previewVariant}
                    title={project.name}
                  />
                  <div className="mt-5 flex items-center justify-between gap-3 px-1">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F6863] dark:text-[#35b8b0]">
                        {project.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {project.name}
                      </h3>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors group-hover:border-[#0F6863] group-hover:bg-[#0F6863] group-hover:text-white dark:border-neutral-800">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Why Habrica Tech */}
      <section className="border-t border-neutral-200/80 bg-white py-20 dark:border-neutral-900 dark:bg-black lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863] dark:text-[#2bb3aa]">
                Why Habrica Tech
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                Built for long-term clarity.
              </h2>
              <div className="mt-5 h-0.5 w-12 bg-[#0F6863]" />
            </FadeIn>

            <StaggerList className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800 lg:col-span-8">
              {whyItems.map((item) => (
                <StaggerItem
                  key={item.number}
                  className="flex flex-col justify-between gap-1.5 py-5 transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 sm:flex-row sm:items-center sm:px-3"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-medium text-[#0F6863] dark:text-[#35b8b0]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.line}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </div>
      </section>

      {/* Our Development Process */}
      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-20 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863] dark:text-[#2bb3aa]">
              Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              How we work
            </h2>
          </FadeIn>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-8 right-8 top-6 hidden h-px bg-neutral-200 dark:bg-neutral-800 lg:block"
            />
            <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {processItems.map((item) => (
                <StaggerItem
                  key={item.step}
                  className="relative rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F6863]/50 dark:border-neutral-800 dark:bg-black dark:hover:border-[#0F6863]/60"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F6863] font-mono text-xs font-semibold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-neutral-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.line}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
