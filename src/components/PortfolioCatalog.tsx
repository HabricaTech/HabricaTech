"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectMockup } from "./ProjectMockup";

export function PortfolioCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...projectCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? "bg-[#3B2418] text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:border-[#3B2418] hover:text-[#3B2418] dark:border-neutral-800 dark:bg-black dark:text-neutral-300 dark:hover:border-[#C89B84] dark:hover:text-[#C89B84]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-neutral-500">
          {filteredProjects.length} of {projects.length} builds
        </span>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B2418]/50 hover:shadow-[0_14px_34px_rgba(59,36,24,0.08)] dark:border-neutral-800 dark:bg-black dark:shadow-none dark:hover:border-[#C89B84]/50"
          >
            <div>
              <ProjectMockup
                variant={project.previewVariant}
                title={project.name}
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#3B2418]/8 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#3B2418] dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-neutral-500">
                  {project.projectTypeLabel}
                </span>
              </div>

              <h2 className="mt-3.5 font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-2xl">
                {project.name}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {project.overview}
              </p>

              <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-900">
                {project.features.slice(0, 2).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B2418] dark:text-[#C89B84]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-neutral-200/80 pt-5 dark:border-neutral-800">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B2418] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2a1910] sm:text-sm"
                >
                  View Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <span className="font-mono text-[11px] text-neutral-500">
                  {project.previewSummary.primaryMetricValue}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
