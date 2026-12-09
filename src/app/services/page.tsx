import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceDetailCard } from "@/components/ServiceDetailCard";
import { CtaBanner } from "@/components/CtaBanner";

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
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E3511] dark:text-[#D98B5F]">
              Services
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-5xl">
              Software capabilities tailored to business needs.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              From custom software and SaaS platforms to AI automation and
              long-term maintenance, every engagement is built for clarity and
              dependability.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-[#6E3511] hover:text-[#6E3511] dark:hover:text-[#D98B5F] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:border-[#6E3511]"
              >
                {service.number} · {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-6">
          {services.map((service) => (
            <ServiceDetailCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
