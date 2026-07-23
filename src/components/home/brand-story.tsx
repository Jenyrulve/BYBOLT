import Image from "next/image";

import { Container } from "@/components/ui/container";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type BrandStoryContent = (typeof homeContent)[Locale]["brandStory"];

export function BrandStory({
  content,
}: {
  content: BrandStoryContent;
}) {
  return (
    <section
      className="relative bg-ivory py-[var(--section-space)]"
      data-home-light
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7" data-reveal>
            <p className="text-[length:var(--type-label)] font-semibold tracking-[0.2em] text-burgundy uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-6 max-w-[14ch] text-[clamp(2.9rem,6.2vw,7rem)] leading-[0.94] font-medium tracking-[-0.055em] text-ink">
              {content.statement}
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9" data-reveal>
            <p className="text-[length:var(--type-lead)] leading-[1.65] text-muted">
              {content.body}
            </p>
          </div>
        </div>

        <div className="mt-[clamp(4rem,8vw,8rem)] grid gap-10 border-t border-line pt-8 lg:grid-cols-12">
          <div
            className="relative min-h-[22rem] overflow-hidden rounded-[var(--radius-image)] lg:col-span-7 lg:min-h-[34rem]"
            data-reveal
          >
            <Image
              alt={content.image.alt}
              className="object-cover saturate-[0.65]"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              src={content.image.src}
              style={{ objectPosition: content.image.position }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(10,11,11,0.42)_100%)]" />
          </div>

          <ol className="divide-y divide-line border-y border-line lg:col-span-4 lg:col-start-9" data-reveal>
            {content.points.map((point, index) => (
              <li className="grid grid-cols-[2rem_1fr] gap-4 py-6" key={point.title}>
                <span className="pt-1 text-xs font-semibold text-copper">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {point.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
