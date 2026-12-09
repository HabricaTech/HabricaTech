"use client";

import { useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { ProjectMockup } from "./ProjectMockup";

export function CaseStudyInspector({ project }: { project: ProjectItem }) {
  const [view, setView] = useState<"ui" | "architecture">("ui");

  return (
    <div
      id="interactive-preview"
      className="scroll-mt-24 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-black sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-[#4B6B0A] dark:text-[#C5F467]">
          {project.previewSummary.moduleLabel}
        </span>

        <div className="inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-0.5 dark:border-neutral-800 dark:bg-neutral-950">
          <button
            type="button"
            onClick={() => setView("ui")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === "ui"
                ? "bg-[#C5F467] text-neutral-950"
                : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            Interface Preview
          </button>
          <button
            type="button"
            onClick={() => setView("architecture")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === "architecture"
                ? "bg-[#C5F467] text-neutral-950"
                : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            Architecture Notes
          </button>
        </div>
      </div>

      {view === "ui" ? (
        <ProjectMockup variant={project.previewVariant} title={project.name} />
      ) : (
        <div className="aspect-[16/10] w-full overflow-y-auto rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
            Architecture Breakdown
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-black">
              <div className="text-xs text-neutral-500">
                {project.previewSummary.primaryMetricLabel}
              </div>
              <div className="mt-1 font-display text-base font-semibold text-[#4B6B0A] dark:text-[#C5F467]">
                {project.previewSummary.primaryMetricValue}
              </div>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-black">
              <div className="text-xs text-neutral-500">
                {project.previewSummary.secondaryMetricLabel}
              </div>
              <div className="mt-1 font-display text-base font-semibold text-[#4B6B0A] dark:text-[#C5F467]">
                {project.previewSummary.secondaryMetricValue}
              </div>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
            {project.architectureHighlights.map((note, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-neutral-200 bg-white p-3.5 dark:border-neutral-800 dark:bg-black"
              >
                <span className="mr-2 font-mono text-xs text-[#4B6B0A] dark:text-[#C5F467]">
                  0{idx + 1}.
                </span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
