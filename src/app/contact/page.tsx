import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Globe, Mail, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project with Habrica Tech. Share your software requirements and goals.",
};

export default function ContactPage() {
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
              Start a Project
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Let&apos;s build{" "}
              <span className="text-[#3B2418] dark:text-[#C89B84]">
                something meaningful.
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Reach out with your project goals or operational challenges to
              start a focused conversation with our engineering team.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80 bg-neutral-50/70 py-16 dark:border-neutral-900 dark:bg-neutral-950 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.02)] dark:border-neutral-800 dark:bg-black dark:shadow-none sm:p-7">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#3B2418] dark:text-[#C89B84]">
                  Direct Channels
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-neutral-950 dark:text-white">
                  Connect with our team
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-neutral-500">Email</div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-0.5 block text-sm font-semibold text-[#3B2418] hover:underline dark:text-[#C89B84]"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-neutral-500">
                        Response time
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-neutral-950 dark:text-white">
                        {siteConfig.responseTime}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B2418]/20 bg-[#3B2418]/8 text-[#3B2418] dark:border-[#C89B84]/30 dark:bg-[#C89B84]/15 dark:text-[#C89B84]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-neutral-500">
                        Working model
                      </div>
                      <div className="mt-0.5 text-sm text-neutral-700 dark:text-neutral-300">
                        {siteConfig.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white shadow-lg sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#3B2418]/55 blur-2xl"
                />
                <div className="relative">
                  <div className="flex items-center gap-2 text-[#C89B84]">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="font-mono text-[11px] uppercase tracking-wider">
                      What Happens Next
                    </span>
                  </div>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300">
                    <li>
                      <strong className="text-white">1. Review:</strong> Our
                      engineering lead reviews your goals and requirements.
                    </li>
                    <li>
                      <strong className="text-white">2. Discovery Call:</strong>{" "}
                      We align on scope, integrations, and timeline.
                    </li>
                    <li>
                      <strong className="text-white">3. Proposal:</strong> You
                      receive a clear technical plan and estimate.
                    </li>
                  </ol>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-sm text-neutral-500 dark:border-neutral-800 dark:bg-black">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
