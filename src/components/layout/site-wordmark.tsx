import Link from "next/link";

import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";

type SiteWordmarkProps = {
  className?: string;
  full?: boolean;
  locale: Locale;
  tone?: "light" | "dark";
};

export function SiteWordmark({
  className = "",
  full = false,
  locale,
  tone = "dark",
}: SiteWordmarkProps) {
  const isLight = tone === "light";

  return (
    <Link
      aria-label={`${siteConfig.brand.fullName} ${
        locale === "en" ? "home" : "首页"
      }`}
      className={`inline-flex min-h-11 shrink-0 items-center gap-3 ${className}`}
      href={`/${locale}`}
    >
      <span
        className={`text-[1.05rem] font-semibold tracking-[0.23em] uppercase ${
          isLight ? "text-warm-white" : "text-ink"
        }`}
      >
        {siteConfig.brand.name}
      </span>
      {full ? (
        <>
          <span
            aria-hidden="true"
            className={`h-4 w-px ${
              isLight ? "bg-white/25" : "bg-ink/20"
            }`}
          />
          <span
            className={`text-[0.6875rem] leading-tight font-medium tracking-[0.12em] uppercase ${
              isLight ? "text-white/55" : "text-muted"
            }`}
          >
            Alloy Fasteners
          </span>
        </>
      ) : null}
    </Link>
  );
}
