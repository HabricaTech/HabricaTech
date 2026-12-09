"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "bg-[#C5F467] text-neutral-950"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:border-[#C5F467] dark:border-neutral-800 dark:bg-black dark:text-neutral-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-neutral-500">
          {filteredProjects.length} of {projects.length} projects
        </span>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5F467]/50 hover:shadow-[0_12px_30px_rgba(197,244,103,0.18)] dark:border-neutral-800 dark:bg-black dark:shadow-none dark:hover:border-[#C5F467]/60"
          >
            <div>
              <ProjectMockup
                variant={project.previewVariant}
                title={project.name}
              />

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#4B6B0A] dark:text-[#C5F467]">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-neutral-500">
                  {project.projectTypeLabel}
                </span>
              </div>

              <h2 className="mt-2 font-display text-xl font-semibold text-neutral-950 dark:text-white">
                {project.name}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {project.overview}
              </p>
            </div>

            <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-neutral-200 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#4B6B0A] dark:text-[#C5F467] hover:underline"
              >
                View case study
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
