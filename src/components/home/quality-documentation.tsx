import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type QualityContent = (typeof homeContent)[Locale]["quality"];

export function QualityDocumentation({
  content,
}: {
  content: QualityContent;
}) {
  return (
    <section className="bg-ivory py-[var(--section-space)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeading
              description={content.description}
              eyebrow={content.eyebrow}
              title={content.title}
            />
            <p className="mt-8 border-l border-copper pl-5 text-sm leading-6 text-muted">
              {content.note}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <div className="relative min-h-[25rem] overflow-hidden rounded-[var(--radius-image)]">
              <Image
                alt={content.image.alt}
                className="object-cover saturate-[0.55]"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={content.image.src}
                style={{ objectPosition: content.image.position }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(10,11,11,0.04),rgba(10,11,11,0.48))]" />
              <div className="absolute bottom-6 left-6 border border-white/30 bg-ink/72 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-warm-white uppercase backdrop-blur-sm">
                {content.imageLabel}
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-16 divide-y divide-line border-y border-line">
          {content.items.map((item, index) => (
            <li
              className="grid gap-4 py-6 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_0.8fr_1.2fr] lg:items-baseline"
              data-reveal
              key={item.title}
            >
              <span className="text-xs font-semibold text-copper">
                Q{index + 1}
              </span>
              <h3 className="text-xl font-medium tracking-[-0.025em]">
                {item.title}
              </h3>
              <p className="max-w-2xl text-sm leading-6 text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
