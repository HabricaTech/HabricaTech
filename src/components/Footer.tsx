import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo href="/" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {siteConfig.positioning}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#B84E00] dark:text-[#EF6905] hover:underline dark:text-[#EF6905]"
            >
              {siteConfig.email}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Company
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-600 transition-colors hover:text-[#B84E00] dark:text-[#EF6905] dark:text-neutral-400 dark:hover:text-[#EF6905]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Capabilities
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="text-neutral-600 transition-colors hover:text-[#B84E00] dark:text-[#EF6905] dark:text-neutral-400 dark:hover:text-[#EF6905]"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Inquiries
              </h3>
              <p className="mt-3.5 text-sm text-neutral-600 dark:text-neutral-400">
                {siteConfig.availability}
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#B84E00] dark:text-[#EF6905] hover:underline dark:text-[#EF6905]"
              >
                Start a Project →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-900 sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Practical · Scalable · Reliable Software
          </p>
        </div>
      </div>
    </footer>
  );
}
