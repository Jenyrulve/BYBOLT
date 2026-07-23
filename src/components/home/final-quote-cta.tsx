import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type FinalCtaContent = (typeof homeContent)[Locale]["finalCta"];

export function FinalQuoteCta({
  content,
  locale,
}: {
  content: FinalCtaContent;
  locale: Locale;
}) {
  return (
    <section className="relative flex min-h-[82svh] items-center overflow-hidden bg-ivory py-[var(--section-space)]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[12vw] hidden w-px bg-line lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 size-96 rounded-full border border-line opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-12 size-72 rounded-full border border-line opacity-70"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-8">
            <p className="text-[length:var(--type-label)] font-semibold tracking-[0.2em] text-burgundy uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(3.2rem,8vw,8.8rem)] leading-[0.88] font-medium tracking-[-0.065em]">
              <span className="block">{content.title}</span>
              <span className="font-editorial block font-normal italic text-copper">
                {content.titleAccent}
              </span>
            </h2>
          </div>

          <div className="border-t border-line pt-6 lg:col-span-3 lg:col-start-10">
            <Link
              className="group flex min-h-16 items-center justify-between gap-6 border-b border-ink py-4 text-lg font-semibold transition-colors duration-[var(--duration-interface)] hover:border-copper hover:text-copper"
              href={`/${locale}/request-a-quote`}
            >
              {content.label}
              <span
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-interface)] group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-muted">{content.note}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
