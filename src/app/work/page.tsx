import type { Metadata } from "next";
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
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4B6B0A] dark:text-[#C5F467]">
              Our Work
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-5xl">
              Reference builds &amp; software architectures.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Internal architectural demonstrations showcasing how Habrica Tech
              designs business systems, SaaS platforms, AI workflows, and mobile
              experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <PortfolioCatalog />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
