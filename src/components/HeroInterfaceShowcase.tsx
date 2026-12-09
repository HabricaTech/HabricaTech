"use client";

import { useState } from "react";

export function HeroInterfaceShowcase() {
  const [view, setView] = useState<"web" | "mobile">("web");

  return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        </div>

        <div className="inline-flex rounded-lg border border-neutral-200 bg-white p-0.5 dark:border-neutral-800 dark:bg-black">
          <button
            type="button"
            onClick={() => setView("web")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              view === "web"
                ? "bg-[#EF6905] text-neutral-950"
                : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            Web
          </button>
          <button
            type="button"
            onClick={() => setView("mobile")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              view === "mobile"
                ? "bg-[#EF6905] text-neutral-950"
                : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
        {view === "web" ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="h-2.5 w-28 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                <div className="h-4 w-44 rounded-full bg-neutral-900 dark:bg-white" />
              </div>
              <span className="h-7 w-20 rounded-md bg-[#EF6905]" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[72, 94, 58].map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-neutral-200 p-3.5 dark:border-neutral-800"
                >
                  <div className="h-2 w-12 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                  <div className="mt-3 h-5 w-16 rounded-full bg-neutral-900 dark:bg-white" />
                  <div className="mt-3 h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900">
                    <div
                      className="h-1.5 rounded-full bg-[#EF6905]"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex h-24 items-end gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
              {[35, 52, 44, 68, 60, 82, 74, 96].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-[#EF6905]"
                  style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[220px] rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <div className="space-y-3">
              <div className="h-3 w-20 rounded-full bg-[#EF6905]" />
              <div className="h-4 w-32 rounded-full bg-neutral-900 dark:bg-white" />
              <div className="space-y-2 pt-2">
                <div className="h-9 rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black" />
                <div className="h-9 rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black" />
              </div>
              <div className="h-9 rounded-lg bg-[#EF6905]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
