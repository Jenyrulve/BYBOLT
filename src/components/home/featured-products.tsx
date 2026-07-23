import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type ProductsContent = (typeof homeContent)[Locale]["products"];

export function FeaturedProducts({
  content,
  locale,
}: {
  content: ProductsContent;
  locale: Locale;
}) {
  return (
    <section className="bg-warm-white py-[var(--section-space)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            description={content.description}
            eyebrow={content.eyebrow}
            title={content.title}
          />
          <p className="text-right text-xs font-semibold tracking-[0.18em] text-muted uppercase lg:col-span-4 lg:col-start-9">
            01 — 04
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {content.items.map((product, index) => (
            <Link
              className="group relative min-h-[28rem] overflow-hidden rounded-[var(--radius-image)] bg-charcoal text-warm-white lg:min-h-[38rem]"
              data-reveal
              href={`/${locale}/products/${product.slug}`}
              key={product.slug}
            >
              <Image
                alt={product.image.alt}
                className="object-cover saturate-[0.72] transition-transform duration-700 ease-[var(--ease-standard)] group-hover:scale-[1.035]"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={product.image.src}
                style={{ objectPosition: product.image.position }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,11,0.05)_25%,rgba(10,11,11,0.88)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex items-end justify-between gap-6 border-t border-white/28 pt-6">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.15em] text-stone uppercase">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 text-[clamp(1.8rem,3vw,3.3rem)] leading-none font-medium tracking-[-0.04em]">
                      {product.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-6 text-white/65">
                      {product.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center border border-white/32 transition-colors duration-[var(--duration-interface)] group-hover:border-copper group-hover:bg-copper"
                  >
                    ↗
                  </span>
                </div>
                <span className="sr-only">{content.linkLabel}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
