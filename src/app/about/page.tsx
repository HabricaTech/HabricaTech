import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  Handshake,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn, StaggerItem, StaggerList } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Habrica Tech's mission, vision, values, and multidisciplinary engineering team.",
};

const values = [
  {
    number: "01",
    icon: Target,
    title: "Practical Problem-Solving",
    description:
      "We prioritize software that works dependably in real business environments over unnecessary complexity.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Architectural Clarity",
    description:
      "Clean codebases, clear documentation, and modular designs keep your systems easy to evolve.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Transparent Collaboration",
    description:
      "Direct communication, honest technical guidance, and predictable milestones keep every stakeholder aligned.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Long-Term Reliability",
    description:
      "Security, accessibility, and performance are built into every stage of delivery.",
  },
];

const teamDisciplines = [
  {
    role: "Product & Systems Architecture",
    focus:
      "Translating business workflows into clean data models, API boundaries, and scalable foundations.",
    practices: ["Domain modeling", "Database design", "Technical roadmaps"],
  },
  {
    role: "Full-Stack & Mobile Engineering",
    focus:
      "Building fast, type-safe web platforms, SaaS applications, ERP/CRM systems, and mobile apps.",
    practices: ["Next.js & TypeScript", "Node.js & PostgreSQL", "React Native"],
  },
  {
    role: "UI/UX & Design Systems",
    focus:
      "Designing calm, intuitive interfaces and reusable components that teams adopt effortlessly.",
    practices: ["Information architecture", "Prototyping", "Accessibility"],
  },
  {
    role: "AI, Automation & Quality Assurance",
    focus:
      "Integrating structured AI workflows, third-party APIs, and automated quality checks.",
    practices: ["Structured LLM flows", "API orchestration", "CI/CD & QA"],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-white py-20 dark:bg-black lg:py-28">
        <div
          aria-hidden="true"
          className="hero-grid-fade pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[400px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3B2418]/25 bg-[#3B2418]/8 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/10 dark:text-[#C89B84]">
              About Habrica Tech
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Engineering practical software that{" "}
              <span className="text-[#3B2418] dark:text-[#C89B84]">
                earns long-term trust.
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Habrica Tech is a software development and digital solutions
              company helping businesses, organizations, and startups transform
              operational challenges into reliable, scalable digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-20 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <FadeIn className="flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-8 shadow-[0_2px_16px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-black dark:shadow-none sm:p-10">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                  <Compass className="h-5 w-5" />
                </span>
                <div className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#3B2418] dark:text-[#C89B84]">
                  Our Mission
                </div>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug text-neutral-950 dark:text-white">
                  To empower businesses through practical, innovative, and
                  reliable software solutions.
                </p>
              </div>
              <p className="mt-6 border-t border-neutral-100 pt-4 text-sm text-neutral-600 dark:border-neutral-900 dark:text-neutral-400">
                Focused on measurable operational clarity, usability, and
                dependable execution.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.06}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-8 text-white shadow-xl sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#3B2418]/50 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#C89B84]">
                  <Cpu className="h-5 w-5" />
                </span>
                <div className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#C89B84]">
                  Our Vision
                </div>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug text-white">
                  To become a trusted technology partner for businesses seeking
                  digital transformation and sustainable growth.
                </p>
              </div>
              <p className="relative mt-6 border-t border-white/10 pt-4 text-sm text-neutral-300">
                Built on honest engineering guidance and systems designed to
                evolve over time.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-neutral-200/80 bg-white py-20 dark:border-neutral-900 dark:bg-black lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3B2418] dark:text-[#C89B84]">
              Principles
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Our values
            </h2>
          </FadeIn>

          <StaggerList className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-800 dark:shadow-none sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem
                  key={val.title}
                  className="flex flex-col justify-between bg-white p-7 dark:bg-black"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-neutral-400">
                        {val.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-base font-semibold text-neutral-950 dark:text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* Team & Multidisciplinary Capabilities */}
      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-20 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3B2418] dark:text-[#C89B84]">
                Our Team
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                A focused, multidisciplinary engineering team.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                Our designers, architects, and engineers collaborate directly
                with your team from initial discovery through ongoing support.
              </p>
              <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-black">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#3B2418] dark:text-[#C89B84]">
                  Direct Collaboration
                </div>
                <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                  Direct access to the engineers building your product, weekly
                  demos, and full code ownership.
                </p>
              </div>
            </FadeIn>

            <StaggerList className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {teamDisciplines.map((item) => (
                <StaggerItem
                  key={item.role}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] dark:border-neutral-800 dark:bg-black dark:shadow-none"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.focus}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neutral-100 pt-4 dark:border-neutral-900">
                    {item.practices.map((practice) => (
                      <span
                        key={practice}
                        className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
                      >
                        {practice}
                      </span>
                    ))}
                  </div>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <span className="font-mono text-xs text-neutral-500">
              {siteConfig.processSteps.length}-stage structured delivery
            </span>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B2418] hover:underline dark:text-[#C89B84]"
            >
              Explore our 10 services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
