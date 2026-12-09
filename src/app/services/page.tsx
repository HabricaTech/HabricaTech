import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceDetailCard } from "@/components/ServiceDetailCard";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Habrica Tech's 10 core software engineering and digital solution services.",
};

export default function ServicesPage() {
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
              Capabilities · 10 Services
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Software capabilities{" "}
              <span className="text-[#3B2418] dark:text-[#C89B84]">
                tailored to business needs.
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              From custom software and SaaS platforms to AI automation and
              long-term maintenance, every engagement is built for clarity and
              dependability.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-neutral-200/90 bg-white/90 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/90 sm:p-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Jump to a service
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50/70 px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-[#3B2418] hover:text-[#3B2418] dark:border-neutral-800 dark:bg-black dark:text-neutral-300 dark:hover:border-[#C89B84] dark:hover:text-[#C89B84]"
                >
                  <span className="font-mono text-[10px] text-[#3B2418] dark:text-[#C89B84]">
                    {service.number}
                  </span>
                  <span className="truncate">{service.shortTitle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-16 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-6">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index < 2 ? index * 0.04 : 0}>
              <ServiceDetailCard service={service} />
            </FadeIn>
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Not sure which technical approach fits best?"
        subtext="Share your operational challenge or product concept and we will help define the right architecture."
        buttonText="Let's Talk"
      />
    </>
  );
}
