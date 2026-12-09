import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceDetailCard({ service }: { service: ServiceItem }) {
  return (
    <article
      id={service.id}
      className="scroll-mt-24 rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.03)] transition-colors hover:border-[#EF6905]/40 dark:border-neutral-800 dark:bg-black dark:shadow-none dark:hover:border-[#EF6905]/50 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-medium text-[#B84E00] dark:text-[#EF6905]">
            SERVICE {service.number}
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-950 dark:text-white">
            {service.title}
          </h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            {service.summary}
          </p>

          <div className="mt-5 rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#B84E00] dark:text-[#EF6905]">
              Problem Solved
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {service.problemSolved}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Benefits
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF6905]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Our Approach
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {service.approach}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-neutral-200 px-2.5 py-1 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#EF6905] px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#d45b02]"
            >
              Discuss Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
