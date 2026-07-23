import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";

type LegalPlaceholderProps = {
  locale: Locale;
  type: "privacy" | "legal";
};

const copy = {
  en: {
    privacy: {
      eyebrow: "Privacy",
      title: "Privacy policy pending review",
      description:
        "This page is reserved for the official privacy policy. The final text will be published only after company and legal review.",
    },
    legal: {
      eyebrow: "Legal",
      title: "Legal notice pending review",
      description:
        "This page is reserved for the official legal notice. Company registration and contact details will appear only after they are confirmed.",
    },
    note: "No unconfirmed company or contact information is published on this page.",
  },
  zh: {
    privacy: {
      eyebrow: "隐私",
      title: "隐私政策待审核",
      description: "本页面预留用于正式隐私政策。最终内容将在公司及法律审核后发布。",
    },
    legal: {
      eyebrow: "法律",
      title: "法律声明待审核",
      description: "本页面预留用于正式法律声明。公司注册及联系信息将在确认后发布。",
    },
    note: "本页面不会展示任何未经确认的公司或联系信息。",
  },
} as const;

export function LegalPlaceholder({ locale, type }: LegalPlaceholderProps) {
  const content = copy[locale];
  const pageCopy = content[type];

  return (
    <main className="flex-1 bg-ivory" id="main-content" tabIndex={-1}>
      <Container className="py-[var(--section-space)]">
        <p className="text-xs font-semibold tracking-[0.18em] text-burgundy uppercase">
          {pageCopy.eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-[length:var(--type-h1)] leading-[var(--leading-heading)] font-medium tracking-[-0.05em]">
          {pageCopy.title}
        </h1>
        <p className="mt-7 max-w-2xl text-[length:var(--type-lead)] leading-[var(--leading-body)] text-muted">
          {pageCopy.description}
        </p>
        <p className="mt-14 max-w-2xl border-t border-line pt-6 text-sm leading-6 text-muted">
          {content.note}
        </p>
      </Container>
    </main>
  );
}
