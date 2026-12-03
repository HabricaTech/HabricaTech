import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/ProjectMockup";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBanner } from "@/components/CtaBanner";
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
  { number: "01", title: "Business-focused development", line: "Built for measurable operational value." },
  { number: "02", title: "Modern and scalable architecture", line: "Clean foundations ready to grow." },
  { number: "03", title: "User-centered design", line: "Intuitive interfaces people adopt fast." },
  { number: "04", title: "Reliable delivery", line: "Clear milestones from start to launch." },
  { number: "05", title: "Long-term technical partnership", line: "Ongoing support beyond release." },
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
      <section className="bg-white py-20 dark:bg-black lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863]">
              Habrica Tech
            </span>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-950 dark:text-white sm:text-5xl">
              Building Digital Solutions That Move Businesses Forward.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              We design, develop, and deliver innovative software solutions that
              help businesses streamline operations, improve customer
              experiences, and unlock new opportunities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F6863] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0c5450]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center rounded-lg border border-neutral-200 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:border-[#0F6863] hover:text-[#0F6863] dark:border-neutral-800 dark:text-white dark:hover:border-[#0F6863]"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-t border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-black">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863]">
                Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                What we build
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-[#0F6863] hover:underline"
            >
              All 10 services →
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((item) => (
              <Link
                key={item.id}
                href={`/services#${item.id}`}
                className="group flex items-start justify-between rounded-xl border border-neutral-200 p-5 transition-colors hover:border-[#0F6863] dark:border-neutral-800 dark:hover:border-[#0F6863]"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F6863]/10 text-[#0F6863]">
                    <ServiceIcon name={item.iconName} className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      {item.line}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-colors group-hover:text-[#0F6863]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863]">
                Our Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                Featured projects
              </h2>
            </div>
            <Link
              href="/work"
              className="text-sm font-medium text-[#0F6863] hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-[#0F6863] dark:border-neutral-800 dark:bg-black dark:hover:border-[#0F6863]"
              >
                <ProjectMockup
                  variant={project.previewVariant}
                  title={project.name}
                />
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F6863]">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-base font-semibold text-neutral-950 dark:text-white">
                      {project.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-colors group-hover:text-[#0F6863]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Habrica Tech */}
      <section className="border-t border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-black">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863]">
                Why Habrica Tech
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                Focused on what matters.
              </h2>
            </div>

            <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800 lg:col-span-8">
              {whyItems.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#0F6863]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-base font-medium text-neutral-950 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F6863]">
            Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            How we work
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processItems.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-black"
              >
                <span className="font-mono text-xs text-[#0F6863]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                  {item.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CtaBanner />
    </>
  );
}
