"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type MaterialsContent = (typeof homeContent)[Locale]["materials"];

export function MaterialSelector({
  content,
  locale,
}: {
  content: MaterialsContent;
  locale: Locale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMaterial = content.items[activeIndex];

  return (
    <section className="bg-ivory py-[var(--section-space)]">
      <Container>
        <SectionHeading
          description={content.description}
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <div
          className="mt-14 overflow-hidden border-y border-line lg:grid lg:grid-cols-[0.78fr_1.22fr]"
          data-reveal
        >
          <div
            aria-label={content.eyebrow}
            className="flex snap-x overflow-x-auto border-b border-line lg:block lg:overflow-visible lg:border-b-0 lg:border-r"
            role="tablist"
          >
            {content.items.map((material, index) => {
              const active = activeIndex === index;

              return (
                <button
                  aria-controls={`material-panel-${material.slug}`}
                  aria-selected={active}
                  className={`group flex min-h-16 min-w-[12.5rem] snap-start items-center justify-between gap-5 border-r border-line px-5 py-4 text-left transition-colors duration-[var(--duration-interface)] lg:min-h-[5.5rem] lg:w-full lg:border-r-0 lg:border-b ${
                    active
                      ? "bg-ink text-warm-white"
                      : "bg-transparent text-ink hover:bg-stone/24"
                  }`}
                  id={`material-tab-${material.slug}`}
                  key={material.slug}
                  onClick={() => setActiveIndex(index)}
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  type="button"
                >
                  <span className="text-lg font-medium tracking-[-0.025em]">
                    {material.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className={active ? "text-copper" : "text-muted"}
                  >
                    0{index + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            aria-labelledby={`material-tab-${activeMaterial.slug}`}
            className="relative min-h-[32rem] overflow-hidden bg-warm-white p-6 sm:p-10 lg:min-h-[34rem] lg:p-14"
            id={`material-panel-${activeMaterial.slug}`}
            key={activeMaterial.slug}
            role="tabpanel"
            tabIndex={0}
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 size-[22rem] rounded-full border-[1px] border-line"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 size-[14rem] rounded-full border-[1px] border-line"
            />
            <span className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              Alloy / {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 max-w-3xl text-[clamp(2.7rem,6vw,6.5rem)] leading-[0.92] font-medium tracking-[-0.055em]">
              {activeMaterial.name}
            </h3>
            <p className="mt-7 max-w-2xl text-[length:var(--type-lead)] leading-[1.55] text-muted">
              {activeMaterial.positioning}
            </p>

            <dl className="mt-12 grid gap-7 border-t border-line pt-7 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-burgundy uppercase">
                  {content.serviceLabel}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-muted">
                  {activeMaterial.environment}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-burgundy uppercase">
                  {content.formsLabel}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-muted">
                  {activeMaterial.forms}
                </dd>
              </div>
            </dl>

            <Link
              className="group mt-10 inline-flex min-h-11 items-center gap-3 border-b border-ink py-2 text-sm font-semibold transition-colors duration-[var(--duration-micro)] hover:border-copper hover:text-copper"
              href={`/${locale}/materials/${activeMaterial.slug}`}
            >
              {content.linkLabel}
              <span
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
