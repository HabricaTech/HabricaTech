import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <BrandLogo href="/" />
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {siteConfig.positioning}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-600 transition-colors hover:text-[#0F6863] dark:text-neutral-400 dark:hover:text-[#0F6863]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-[#0F6863] hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-500 sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Software Development &amp; Digital Solutions</p>
        </div>
      </div>
    </footer>
  );
}
