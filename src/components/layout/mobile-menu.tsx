"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { SiteWordmark } from "@/components/layout/site-wordmark";
import { Button } from "@/components/ui/button";
import {
  localizedHref,
  primaryNavigation,
  siteConfig,
} from "@/config/site";
import type { Locale } from "@/i18n/config";

type MobileMenuProps = {
  locale: Locale;
  pathname: string;
  triggerTone: "light" | "dark";
};

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileMenu({
  locale,
  pathname,
  triggerTone,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = `mobile-menu-${useId().replaceAll(":", "")}`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu({ restoreFocus = true } = {}) {
    setIsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key !== "Tab" || !panelRef.current) {
      return;
    }

    const focusableElements = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement?.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement?.focus();
    }
  }

  const triggerIsLight = triggerTone === "light";

  return (
    <div className="lg:hidden">
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-label={locale === "en" ? "Open navigation menu" : "打开导航菜单"}
        className={`inline-flex min-h-11 items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-[var(--duration-micro)] ${
          triggerIsLight
            ? "text-warm-white hover:text-copper"
            : "text-ink hover:text-burgundy"
        }`}
        onClick={() => setIsOpen(true)}
        ref={triggerRef}
        type="button"
      >
        <span>{locale === "en" ? "Menu" : "菜单"}</span>
        <span aria-hidden="true" className="grid gap-1">
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-5 bg-current" />
        </span>
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-[var(--z-modal)]">
          <button
            aria-label={locale === "en" ? "Close navigation menu" : "关闭导航菜单"}
            className="absolute inset-0 bg-ink/65"
            onClick={() => closeMenu()}
            tabIndex={-1}
            type="button"
          />
          <div
            aria-label={locale === "en" ? "Mobile navigation" : "移动导航"}
            aria-modal="true"
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col overflow-y-auto border-l border-line bg-ivory text-ink"
            id={menuId}
            onKeyDown={handlePanelKeyDown}
            ref={panelRef}
            role="dialog"
          >
            <div className="flex min-h-[var(--header-height)] items-center justify-between border-b border-line px-[var(--content-gutter)]">
              <SiteWordmark locale={locale} />
              <button
                aria-label={locale === "en" ? "Close menu" : "关闭菜单"}
                className="inline-grid size-11 place-items-center transition-colors duration-[var(--duration-micro)] hover:text-burgundy"
                onClick={() => closeMenu()}
                ref={closeButtonRef}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="24"
                  viewBox="0 0 24 24"
                  width="24"
                >
                  <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <nav
              aria-label={locale === "en" ? "Mobile primary navigation" : "移动端主导航"}
              className="flex flex-1 flex-col px-[var(--content-gutter)] py-8"
            >
              <ul className="divide-y divide-line border-y border-line">
                {primaryNavigation.map((item) => {
                  const href = localizedHref(locale, item.href);
                  const active = isActivePath(pathname, href);

                  return (
                    <li key={item.href}>
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-16 items-center justify-between py-4 text-[clamp(1.4rem,7vw,2rem)] leading-tight tracking-[-0.035em] transition-colors duration-[var(--duration-micro)] ${
                          active ? "text-burgundy" : "text-ink hover:text-copper"
                        }`}
                        href={href}
                        onClick={() => closeMenu({ restoreFocus: false })}
                      >
                        {item.label[locale]}
                        <span aria-hidden="true" className="text-base">
                          ↗
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Button
                className="mt-8 w-full"
                href={localizedHref(locale, siteConfig.cta.href)}
                icon={<span>↗</span>}
                onClick={() => closeMenu({ restoreFocus: false })}
              >
                {siteConfig.cta.label[locale]}
              </Button>

              <div className="mt-auto flex items-end justify-between gap-5 pt-12">
                <LocaleSwitcher
                  locale={locale}
                  onNavigate={() => closeMenu({ restoreFocus: false })}
                />
                <p className="max-w-40 text-right text-xs leading-5 text-muted">
                  {locale === "en"
                    ? "Nickel alloy fastening systems"
                    : "镍基合金紧固系统"}
                </p>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </div>
  );
}
