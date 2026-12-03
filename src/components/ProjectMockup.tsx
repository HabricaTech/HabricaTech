import type { ProjectPreviewVariant } from "@/data/projects";

interface ProjectMockupProps {
  variant: ProjectPreviewVariant;
  title: string;
}

export function ProjectMockup({ variant, title }: ProjectMockupProps) {
  return (
    <div
      aria-label={`${title} preview`}
      className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="flex h-full flex-col justify-between rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-black">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </div>
          <span className="h-2 w-10 rounded-full bg-[#0F6863]/40" />
        </div>

        {variant === "nexus-erp" && (
          <div className="my-auto grid grid-cols-3 gap-2.5">
            <div className="col-span-1 space-y-2 rounded-lg border border-neutral-200 p-2.5 dark:border-neutral-800">
              <div className="h-2 w-full rounded bg-[#0F6863]" />
              <div className="h-2 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-2 w-5/6 rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
            <div className="col-span-2 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950" />
                <div className="h-10 rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950" />
              </div>
              <div className="h-10 rounded-lg border border-neutral-200 bg-[#0F6863]/10 dark:border-neutral-800" />
            </div>
          </div>
        )}

        {variant === "verve-saas" && (
          <div className="my-auto space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-3 w-28 rounded-full bg-neutral-900 dark:bg-white" />
              <div className="h-5 w-14 rounded bg-[#0F6863]" />
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900">
                <div className="h-2.5 w-3/4 rounded-full bg-[#0F6863]" />
              </div>
              <div className="h-2.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900">
                <div className="h-2.5 w-1/2 rounded-full bg-[#0F6863]/70" />
              </div>
            </div>
          </div>
        )}

        {variant === "meridian-ai" && (
          <div className="my-auto grid grid-cols-2 gap-3">
            <div className="space-y-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="h-2 w-12 rounded bg-[#0F6863]" />
              <div className="h-2 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-2 w-4/5 rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
            <div className="space-y-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="h-2 w-14 rounded bg-neutral-900 dark:bg-white" />
              <div className="h-2 w-3/4 rounded bg-[#0F6863]/60" />
              <div className="h-6 w-full rounded bg-[#0F6863]" />
            </div>
          </div>
        )}

        {variant === "cartflow-b2b" && (
          <div className="my-auto space-y-2">
            <div className="h-7 rounded-md border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950" />
            <div className="h-7 rounded-md border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950" />
            <div className="ml-auto h-6 w-20 rounded-md bg-[#0F6863]" />
          </div>
        )}

        {variant === "fieldpulse-mobile" && (
          <div className="my-auto flex items-center justify-center gap-4">
            <div className="h-20 w-32 rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="h-2 w-14 rounded bg-[#0F6863]" />
              <div className="mt-2 h-2 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="mt-1.5 h-2 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
            <div className="h-24 w-14 rounded-xl border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="mx-auto h-1 w-5 rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="mt-3 h-8 rounded bg-white dark:bg-black" />
              <div className="mt-2 h-3 rounded bg-[#0F6863]" />
            </div>
          </div>
        )}

        <div className="h-1 w-12 rounded-full bg-neutral-200 dark:bg-neutral-800" />
      </div>
    </div>
  );
}
