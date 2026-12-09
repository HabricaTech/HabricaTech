import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-white px-6 py-24 dark:bg-black">
      <div className="max-w-md text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B84E00] dark:text-[#EF6905]">
          404 · Page Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-neutral-950 dark:text-white">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          The page you requested may have moved or no longer exists.
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#EF6905] px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-[#d45b02]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
