import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";

import "../globals.css";

const instrumentSans = Instrument_Sans({
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  preload: true,
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: "variable",
});

const cormorantGaramond = Cormorant_Garamond({
  display: "swap",
  fallback: ["Georgia", "serif"],
  preload: true,
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  weight: "variable",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: siteConfig.brand.fullName,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description.en,
  openGraph: {
    type: "website",
    title: siteConfig.brand.fullName,
    description: siteConfig.brand.description.en,
    images: [
      {
        alt: "VICHI Nickel Alloy Fastening Systems",
        height: 907,
        url: "/og-home.png",
        width: 1734,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.brand.fullName,
    description: siteConfig.brand.description.en,
    images: ["/og-home.png"],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className={`${instrumentSans.variable} ${cormorantGaramond.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a className="skip-link" href="#main-content">
          {locale === "en" ? "Skip to main content" : "跳至主要内容"}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
