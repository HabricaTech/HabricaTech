import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PortfolioCatalog } from "@/components/PortfolioCatalog";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Habrica Tech's portfolio of reference software architectures and digital solutions.",
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-20 dark:bg-black lg:py-24">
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
              Our Work &amp; Blueprints
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Reference builds &amp;{" "}
              <span className="text-[#3B2418] dark:text-[#C89B84]">
                software architectures.
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Internal architectural demonstrations showcasing how Habrica Tech
              designs business systems, SaaS platforms, AI workflows, and mobile
              experiences.
            </p>
          </div>

          <div className="mt-8 inline-flex max-w-2xl items-start gap-2.5 rounded-xl border border-neutral-200/90 bg-neutral-50/90 px-4 py-3 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950/90 dark:text-neutral-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B2418] dark:text-[#C89B84]" />
            <span>
              Transparency note: These case studies are internal reference
              builds created by Habrica Tech to demonstrate our engineering and
              UX standards—none are attributed to external client companies.
            </span>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-16 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <PortfolioCatalog />
        </div>
      </section>

      <CtaBanner
        headline="Want to build something tailored to your workflows?"
        subtext="Let's discuss your goals and map out a clean, scalable implementation plan."
        buttonText="Start a Project"
      />
    </>
  );
}
