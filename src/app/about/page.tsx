import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Habrica Tech's mission, vision, values, and multidisciplinary engineering team.",
};

const values = [
  {
    title: "Practical Problem-Solving",
    description:
      "We prioritize software that works dependably in real business environments over unnecessary complexity.",
  },
  {
    title: "Architectural Clarity",
    description:
      "Clean codebases, clear documentation, and modular designs keep your systems easy to evolve.",
  },
  {
    title: "Transparent Collaboration",
    description:
      "Direct communication, honest technical guidance, and predictable milestones keep every stakeholder aligned.",
  },
  {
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
  },
  {
    role: "Full-Stack & Mobile Engineering",
    focus:
      "Building fast, type-safe web platforms, SaaS applications, ERP/CRM systems, and mobile apps.",
  },
  {
    role: "UI/UX & Design Systems",
    focus:
      "Designing calm, intuitive interfaces and reusable components that teams adopt effortlessly.",
  },
  {
    role: "AI, Automation & Quality Assurance",
    focus:
      "Integrating structured AI workflows, third-party APIs, and automated quality checks.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-20 dark:bg-black lg:py-24">
        <div
          aria-hidden="true"
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#172B45] dark:text-[#7FB0E6]">
              About Habrica Tech
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-5xl">
              Engineering practical software that moves businesses forward.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Habrica Tech is a software development and digital solutions
              company helping businesses, organizations, and startups transform
              operational challenges into reliable, scalable digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-black">
              <div className="font-mono text-xs uppercase tracking-wider text-[#172B45] dark:text-[#7FB0E6]">
                Our Mission
              </div>
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-neutral-950 dark:text-white">
                To empower businesses through practical, innovative, and reliable
                software solutions.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-black">
              <div className="font-mono text-xs uppercase tracking-wider text-[#172B45] dark:text-[#7FB0E6]">
                Our Vision
              </div>
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-neutral-950 dark:text-white">
                To become a trusted technology partner for businesses seeking
                digital transformation and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-black lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white sm:text-3xl">
            Our values
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950"
              >
                <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#172B45] dark:text-[#7FB0E6]">
              Our Team
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-950 dark:text-white sm:text-3xl">
              A focused, multidisciplinary engineering and design team.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              Our designers, architects, and engineers work directly with your
              team from initial discovery to production support.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {teamDisciplines.map((item) => (
              <div
                key={item.role}
                className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black"
              >
                <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              {siteConfig.processSteps.length}-stage structured delivery
            </span>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#172B45] dark:text-[#7FB0E6] hover:underline"
            >
              Explore our services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
