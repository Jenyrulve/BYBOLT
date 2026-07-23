"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { locales, type Locale } from "@/i18n/config";

type LocaleSwitcherProps = {
  className?: string;
  locale: Locale;
  onNavigate?: () => void;
  tone?: "light" | "dark";
};

function LocaleSwitcherFallback({
  className = "",
  locale,
  tone = "dark",
}: Omit<LocaleSwitcherProps, "onNavigate">) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase ${
        tone === "light" ? "text-white/70" : "text-muted"
      } ${className}`}
    >
      <span className={locale === "en" ? "text-current" : "opacity-55"}>EN</span>
      <span className="opacity-35">/</span>
      <span className={locale === "zh" ? "text-current" : "opacity-55"}>中文</span>
    </span>
  );
}

function LocaleSwitcherInner({
  className = "",
  locale,
  onNavigate,
  tone = "dark",
}: LocaleSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [hash, setHash] = useState("");
  const alternateLocale: Locale = locale === "en" ? "zh" : "en";

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  const pathSegments = pathname.split("/");
  if (locales.includes(pathSegments[1] as Locale)) {
    pathSegments[1] = alternateLocale;
  } else {
    pathSegments.splice(1, 0, alternateLocale);
  }

  const query = searchParams.toString();
  const targetHref = `${pathSegments.join("/")}${query ? `?${query}` : ""}${hash}`;
  const isLight = tone === "light";
  const mutedClassName = isLight
    ? "text-white/55 hover:text-warm-white"
    : "text-muted hover:text-ink";
  const currentClassName = isLight ? "text-warm-white" : "text-ink";

  return (
    <div
      aria-label={locale === "en" ? "Language selector" : "语言切换"}
      className={`inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase ${className}`}
      role="group"
    >
      {locale === "en" ? (
        <span aria-current="true" className={currentClassName}>
          EN
        </span>
      ) : (
        <Link
          aria-label="Switch language to English"
          className={`transition-colors duration-[var(--duration-micro)] ${mutedClassName}`}
          href={targetHref}
          hrefLang="en"
          onClick={onNavigate}
        >
          EN
        </Link>
      )}
      <span aria-hidden="true" className={isLight ? "text-white/25" : "text-ink/20"}>
        /
      </span>
      {locale === "zh" ? (
        <span aria-current="true" className={currentClassName}>
          中文
        </span>
      ) : (
        <Link
          aria-label="切换到中文"
          className={`transition-colors duration-[var(--duration-micro)] ${mutedClassName}`}
          href={targetHref}
          hrefLang="zh"
          onClick={onNavigate}
        >
          中文
        </Link>
      )}
    </div>
  );
}

export function LocaleSwitcher(props: LocaleSwitcherProps) {
  return (
    <Suspense fallback={<LocaleSwitcherFallback {...props} />}>
      <LocaleSwitcherInner {...props} />
    </Suspense>
  );
}
