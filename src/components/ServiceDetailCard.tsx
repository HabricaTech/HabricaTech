import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceDetailCard({ service }: { service: ServiceItem }) {
  return (
    <article
      id={service.id}
      className="scroll-mt-24 rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-[#3B2418]/40 dark:border-neutral-800 dark:bg-black dark:shadow-none dark:hover:border-[#C89B84]/40 sm:p-8 lg:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Title, Tagline, Problem Solved */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
              <ServiceIcon name={service.iconName} className="h-5 w-5" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wider text-[#3B2418] dark:text-[#C89B84]">
              SERVICE {service.number}
            </span>
          </div>

          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            {service.title}
          </h2>
          <p className="mt-2 text-sm font-medium text-[#3B2418] dark:text-[#C89B84]">
            {service.tagline}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {service.summary}
          </p>

          <div className="mt-6 rounded-xl border border-neutral-200/90 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#3B2418] dark:text-[#C89B84]">
              Business Problem Solved
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {service.problemSolved}
            </p>
          </div>
        </div>

        {/* Right: Benefits, Approach, Deliverables, Tech & CTA */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Key Benefits
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B2418] dark:text-[#C89B84]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Habrica Tech Approach
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {service.approach}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Typical Deliverables
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B2418] dark:bg-[#C89B84]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-5 dark:border-neutral-800">
            <div className="flex flex-wrap gap-1.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#3B2418] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2a1910]"
            >
              Discuss This Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
