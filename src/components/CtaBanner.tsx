import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  headline?: string;
  subtext?: string;
  buttonText?: string;
  href?: string;
}

export function CtaBanner({
  headline = "Have an idea? Let's build something meaningful.",
  subtext,
  buttonText = "Let's Talk",
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section className="border-t border-neutral-200 bg-white py-20 dark:border-neutral-900 dark:bg-black lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 px-8 py-12 text-white shadow-xl dark:border-neutral-800 dark:bg-neutral-950 sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6E3511]/45 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D98B5F]">
                Start a Conversation
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {headline}
              </h2>
              {subtext && (
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {subtext}
                </p>
              )}
            </div>
            <Link
              href={href}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-[#6E3511] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#6E3511]/30 transition-all hover:bg-[#874419]"
            >
              {buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
