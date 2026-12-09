import type { Metadata } from "next";
import { Suspense } from "react";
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
          className="bg-teal-glow pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3B2418] dark:text-[#C89B84]">
              Contact
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-5xl">
              Let&apos;s build something meaningful.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
              Reach out with your project goals or operational challenges to
              start a focused conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  Direct Contact
                </h2>
                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <div className="text-xs text-neutral-500">Email</div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-[#3B2418] dark:text-[#C89B84] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Response time</div>
                    <div className="text-neutral-950 dark:text-white">
                      {siteConfig.responseTime}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Availability</div>
                    <div className="text-neutral-700 dark:text-neutral-300">
                      {siteConfig.availability}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-xl border border-neutral-200 bg-white p-8 text-sm text-neutral-500 dark:border-neutral-800 dark:bg-black">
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
