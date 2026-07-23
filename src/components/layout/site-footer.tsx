import Link from "next/link";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { SiteWordmark } from "@/components/layout/site-wordmark";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  legalNavigation,
  localizedHref,
  primaryNavigation,
  siteConfig,
} from "@/config/site";
import type { Locale } from "@/i18n/config";

export function SiteFooter({ locale }: { locale: Locale }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-charcoal text-warm-white">
      <Container className="py-[var(--section-space-compact)]">
        <div className="grid gap-14 border-b border-white/12 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <SiteWordmark full locale={locale} tone="light" />
            <p className="mt-7 max-w-xl text-[length:var(--type-lead)] leading-[1.55] text-white/62">
              {siteConfig.brand.description[locale]}
            </p>
          </div>

          <nav
            aria-label={locale === "en" ? "Footer navigation" : "页脚导航"}
            className="lg:col-span-2 lg:col-start-8"
          >
            <p className="text-[length:var(--type-label)] font-semibold tracking-[0.17em] text-white/40 uppercase">
              {locale === "en" ? "Navigate" : "网站导航"}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2 lg:grid-cols-1">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex min-h-11 items-center text-sm text-white/72 transition-colors duration-[var(--duration-micro)] hover:text-copper"
                    href={localizedHref(locale, item.href)}
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-[length:var(--type-label)] font-semibold tracking-[0.17em] text-white/40 uppercase">
              {locale === "en" ? "Start a project" : "开始项目"}
            </p>
            <p className="mt-5 text-sm leading-6 text-white/62">
              {locale === "en"
                ? "Share a drawing, standard or service requirement."
                : "提交图纸、标准或服役工况要求。"}
            </p>
            <Button
              className="mt-6"
              href={localizedHref(locale, siteConfig.cta.href)}
              surface="dark"
              variant="text"
            >
              {siteConfig.cta.label[locale]} ↗
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-7 pt-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {siteConfig.brand.fullName}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNavigation.map((item) => (
              <Link
                className="inline-flex min-h-11 items-center transition-colors duration-[var(--duration-micro)] hover:text-warm-white"
                href={localizedHref(locale, item.href)}
                key={item.href}
              >
                {item.label[locale]}
              </Link>
            ))}
            <LocaleSwitcher locale={locale} tone="light" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
