import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type IndustriesContent = (typeof homeContent)[Locale]["industries"];

export function IndustryGallery({
  content,
}: {
  content: IndustriesContent;
}) {
  return (
    <section className="bg-warm-white py-[var(--section-space)]">
      <Container>
        <SectionHeading
          description={content.description}
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <div className="mt-14 grid auto-rows-[17rem] gap-4 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[15rem]">
          {content.items.map((industry, index) => {
            const sizeClass =
              index === 0 || index === 5
                ? "lg:col-span-7 lg:row-span-2"
                : index === 1 || index === 4
                  ? "lg:col-span-5"
                  : "lg:col-span-5";

            return (
              <article
                className={`group relative overflow-hidden rounded-[var(--radius-image)] bg-charcoal text-warm-white ${sizeClass}`}
                data-reveal
                key={industry.title}
              >
                <Image
                  alt={industry.image.alt}
                  className="object-cover saturate-[0.58] transition-transform duration-700 ease-[var(--ease-standard)] group-hover:scale-[1.025]"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 58vw"
                  src={industry.image.src}
                  style={{ objectPosition: industry.image.position }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,11,0.04)_30%,rgba(10,11,11,0.84)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-[0.6875rem] font-semibold tracking-[0.16em] text-stone uppercase">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-2xl font-medium tracking-[-0.035em]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-white/62">
                    {industry.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
