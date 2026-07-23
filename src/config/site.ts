import type { Locale } from "@/i18n/config";

export const siteConfig = {
  brand: {
    name: "VICHI",
    fullName: "VICHI Alloy Fasteners",
    description: {
      en: "Premium nickel alloy fasteners engineered for extreme heat, corrosion and critical industrial environments.",
      zh: "面向极端高温、腐蚀及关键工业环境的高端镍基合金紧固件。",
    },
    logoAsset: null,
  },
  primaryLocale: "en" satisfies Locale,
  locales: {
    en: { shortLabel: "EN", label: "English" },
    zh: { shortLabel: "中文", label: "中文" },
  },
  cta: {
    href: "/request-a-quote",
    label: { en: "Request a Quote", zh: "提交询价" },
  },
  contact: {
    email: null,
    phone: null,
    address: null,
    legalName: null,
  },
} as const;

export type NavigationItem = {
  href: string;
  label: Record<Locale, string>;
};

export const primaryNavigation: NavigationItem[] = [
  { href: "/products", label: { en: "Products", zh: "产品" } },
  { href: "/materials", label: { en: "Materials", zh: "材料" } },
  {
    href: "/capabilities",
    label: { en: "Capabilities", zh: "技术能力" },
  },
  { href: "/quality", label: { en: "Quality", zh: "质量体系" } },
  { href: "/about", label: { en: "About", zh: "关于我们" } },
];

export const legalNavigation: NavigationItem[] = [
  { href: "/privacy", label: { en: "Privacy", zh: "隐私政策" } },
  { href: "/legal", label: { en: "Legal Notice", zh: "法律声明" } },
];

export function localizedHref(locale: Locale, href: string) {
  return `/${locale}${href === "/" ? "" : href}`;
}
