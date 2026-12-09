import Link from "next/link";

interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 group">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EF6905] text-neutral-950 transition-opacity group-hover:opacity-90"
        aria-hidden="true"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 5V19M18 5V19M6 12H18"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-neutral-950 dark:text-white">
        Habrica <span className="text-[#B84E00] dark:text-[#EF6905]">Tech</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus-visible:rounded-lg">
      {content}
    </Link>
  );
}
