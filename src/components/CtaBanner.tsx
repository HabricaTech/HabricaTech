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
    <section className="border-t border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-800 dark:bg-neutral-950 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              {headline}
            </h2>
            {subtext && (
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {subtext}
              </p>
            )}
          </div>
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0F6863] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0c5450]"
          >
            {buttonText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
