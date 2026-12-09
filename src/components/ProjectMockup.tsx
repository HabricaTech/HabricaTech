import type { ProjectPreviewVariant } from "@/data/projects";

interface ProjectMockupProps {
  variant: ProjectPreviewVariant;
  title: string;
}

export function ProjectMockup({ variant, title }: ProjectMockupProps) {
  return (
    <div
      aria-label={`${title} preview`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200/90 bg-neutral-100/70 p-3 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="flex h-full flex-col justify-between rounded-lg border border-neutral-200/90 bg-white p-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-transform duration-300 group-hover:scale-[1.018] dark:border-neutral-800 dark:bg-black dark:shadow-none">
        {/* Window bar */}
        <div className="flex items-center justify-between border-b border-neutral-100 pb-2 dark:border-neutral-900">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EF6905]/25 px-2 py-0.5 font-mono text-[9px] font-medium text-[#B84E00] dark:text-[#EF6905] dark:bg-[#EF6905]/15 dark:text-[#EF6905]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B84E00] dark:bg-[#EF6905]" />
            {variant === "nexus-erp" && "ERP · LEDGER"}
            {variant === "verve-saas" && "SAAS · BILLING"}
            {variant === "meridian-ai" && "AI · EXTRACT"}
            {variant === "cartflow-b2b" && "B2B · ORDERS"}
            {variant === "fieldpulse-mobile" && "MOBILE · SYNC"}
          </span>
        </div>

        {/* Crisp mini product UI */}
        {variant === "nexus-erp" && (
          <div className="my-auto grid grid-cols-12 gap-2.5 pt-2">
            <div className="col-span-4 flex flex-col justify-between rounded-lg border border-neutral-200/80 bg-neutral-50/80 p-2.5 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="space-y-1.5 text-[10px]">
                <div className="rounded bg-[#EF6905] px-2 py-1 font-semibold text-neutral-950">
                  Ledger
                </div>
                <div className="px-2 py-0.5 text-neutral-500">Orders</div>
                <div className="px-2 py-0.5 text-neutral-500">Stock</div>
              </div>
              <div className="font-mono text-[9px] text-[#B84E00] dark:text-[#EF6905]">
                Hub Synced
              </div>
            </div>
            <div className="col-span-8 flex flex-col justify-between gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-neutral-200/80 p-2.5 dark:border-neutral-800">
                  <div className="text-[9px] text-neutral-500">Active SKUs</div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-neutral-950 dark:text-white">
                    2,480
                  </div>
                </div>
                <div className="rounded-lg border border-neutral-200/80 p-2.5 dark:border-neutral-800">
                  <div className="text-[9px] text-neutral-500">Integrity</div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-[#B84E00] dark:text-[#EF6905]">
                    100%
                  </div>
                </div>
              </div>
              <div className="flex h-11 items-end gap-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/70 px-2.5 py-2 dark:border-neutral-800 dark:bg-neutral-950">
                {[45, 62, 54, 78, 70, 94].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-[#EF6905]"
                    style={{ height: `${h}%`, opacity: 0.4 + i * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {variant === "verve-saas" && (
          <div className="my-auto space-y-2.5 pt-2">
            <div className="flex items-center justify-between rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950">
              <div>
                <div className="text-[11px] font-semibold text-neutral-950 dark:text-white">
                  Tenant Workspace
                </div>
                <div className="font-mono text-[9px] text-neutral-500">
                  Growth Plan · RBAC
                </div>
              </div>
              <span className="rounded-md bg-[#EF6905] px-2.5 py-1 text-[9px] font-semibold text-neutral-950">
                Active
              </span>
            </div>
            <div className="space-y-2 rounded-lg border border-neutral-200/80 p-2.5 dark:border-neutral-800">
              <div>
                <div className="flex justify-between text-[9px] text-neutral-500">
                  <span>API Quota</span>
                  <span className="font-mono text-[#B84E00] dark:text-[#EF6905]">
                    78%
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900">
                  <div className="h-1.5 w-[78%] rounded-full bg-[#EF6905]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[9px] text-neutral-500">
                  <span>Team Seats</span>
                  <span className="font-mono text-[#B84E00] dark:text-[#EF6905]">
                    18 / 25
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900">
                  <div className="h-1.5 w-[72%] rounded-full bg-[#EF6905]/75" />
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === "meridian-ai" && (
          <div className="my-auto grid grid-cols-2 gap-2.5 pt-2">
            <div className="flex flex-col justify-between rounded-lg border border-neutral-200/80 bg-neutral-50/80 p-3 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="font-mono text-[9px] text-neutral-500">
                INVOICE PDF
              </div>
              <div className="my-2 space-y-1 text-[10px] text-neutral-700 dark:text-neutral-300">
                <div className="flex justify-between">
                  <span>#841</span>
                  <span className="font-mono">$1,720</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Tax</span>
                  <span className="font-mono">$0.00</span>
                </div>
              </div>
              <div className="font-mono text-[9px] text-[#B84E00] dark:text-[#EF6905]">
                98.6% Conf.
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-[#EF6905]/35 bg-[#EF6905]/5 p-3 dark:bg-[#EF6905]/10">
              <div className="font-mono text-[9px] text-[#B84E00] dark:text-[#EF6905]">
                JSON OUTPUT
              </div>
              <div className="my-2 font-mono text-[9px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <div>{`"valid": true`}</div>
                <div>{`"total": 1720`}</div>
              </div>
              <div className="rounded bg-[#EF6905] py-1 text-center text-[9px] font-semibold text-neutral-950">
                Approve
              </div>
            </div>
          </div>
        )}

        {variant === "cartflow-b2b" && (
          <div className="my-auto space-y-1.5 pt-2 font-mono text-[10px]">
            {[
              ["SKU-4021", "150", "$24.50"],
              ["SKU-4089", "300", "$18.00"],
              ["SKU-5104", "40", "$62.00"],
            ].map(([sku, qty, price]) => (
              <div
                key={sku}
                className="flex items-center justify-between rounded-md border border-neutral-200/80 bg-neutral-50/70 px-2.5 py-1.5 dark:border-neutral-800 dark:bg-neutral-950"
              >
                <span className="text-neutral-900 dark:text-neutral-100">
                  {sku}
                </span>
                <span className="text-neutral-500">{qty} qty</span>
                <span className="text-[#B84E00] dark:text-[#EF6905]">
                  {price}
                </span>
              </div>
            ))}
          </div>
        )}

        {variant === "fieldpulse-mobile" && (
          <div className="my-auto flex items-center justify-center gap-4 pt-2">
            <div className="w-36 space-y-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 p-2.5 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="font-mono text-[9px] text-[#B84E00] dark:text-[#EF6905]">
                DISPATCH
              </div>
              <div className="text-[10px] font-medium text-neutral-900 dark:text-white">
                Job #312 · On Site
              </div>
              <div className="text-[9px] text-neutral-500">
                Offline queue ready
              </div>
            </div>
            <div className="flex h-24 w-16 flex-col justify-between rounded-xl border border-neutral-300 bg-neutral-50 p-2 shadow-sm dark:border-neutral-700 dark:bg-neutral-950">
              <div className="mx-auto h-1 w-5 rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="rounded border border-neutral-200 bg-white p-1.5 text-center font-mono text-[8px] text-neutral-700 dark:border-neutral-800 dark:bg-black dark:text-neutral-300">
                Signed ✓
              </div>
              <div className="rounded bg-[#EF6905] py-0.5 text-center text-[8px] font-semibold text-neutral-950">
                Sync
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1.5 text-[9px] text-neutral-400">
          <span>Habrica Tech</span>
          <span className="font-mono">UI Preview</span>
        </div>
      </div>
    </div>
  );
}
