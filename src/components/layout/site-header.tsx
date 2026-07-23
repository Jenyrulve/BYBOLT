"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SiteWordmark } from "@/components/layout/site-wordmark";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  localizedHref,
  primaryNavigation,
  siteConfig,
} from "@/config/site";
import type { Locale } from "@/i18n/config";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [hasScrolled, setHasScrolled] = useState(false);
  const homeHref = localizedHref(locale, "/");
  const isHome = pathname === homeHref || pathname === `${homeHref}/`;
  const usesDarkTheme = isHome;

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const headerClassName = usesDarkTheme
    ? hasScrolled
      ? "border-white/10 bg-ink/95 text-warm-white backdrop-blur-md"
      : "border-transparent bg-transparent text-warm-white"
    : "border-line bg-ivory/95 text-ink backdrop-blur-md";
  const tone = usesDarkTheme ? "light" : "dark";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[var(--z-header)] h-[var(--header-height)] border-b transition-[background-color,border-color] duration-[var(--duration-interface)] ${headerClassName}`}
      >
        <Container className="flex h-full items-center justify-between gap-5">
          <SiteWordmark
            full
            locale={locale}
            tone={tone}
          />

          <div className="hidden min-w-0 flex-1 items-center justify-end gap-[clamp(1.25rem,2.2vw,2.75rem)] lg:flex">
            <nav aria-label={locale === "en" ? "Primary navigation" : "主导航"}>
              <ul className="flex items-center gap-[clamp(1rem,1.55vw,1.75rem)]">
                {primaryNavigation.map((item) => {
                  const href = localizedHref(locale, item.href);
                  const active = isActivePath(pathname, href);

                  return (
                    <li key={item.href}>
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={`relative inline-flex min-h-11 items-center text-[0.8125rem] font-medium tracking-[0.01em] transition-colors duration-[var(--duration-micro)] after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:transition-transform after:duration-[var(--duration-micro)] ${
                          usesDarkTheme
                            ? "hover:text-white after:bg-copper"
                            : "hover:text-burgundy after:bg-burgundy"
                        } ${active ? "after:scale-x-100" : "after:scale-x-0"} `}
                        href={href}
                      >
                        {item.label[locale]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <LocaleSwitcher locale={locale} tone={tone} />

            <Button
              className="shrink-0 px-4"
              href={localizedHref(locale, siteConfig.cta.href)}
              surface={usesDarkTheme ? "dark" : "light"}
              variant="secondary"
            >
              {siteConfig.cta.label[locale]}
            </Button>
          </div>

          <MobileMenu
            key={pathname}
            locale={locale}
            pathname={pathname}
            triggerTone={tone}
          />
        </Container>
      </header>
      {!isHome ? <div aria-hidden="true" className="h-[var(--header-height)]" /> : null}
    </>
  );
}
