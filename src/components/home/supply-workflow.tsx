"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";
import { getGsap } from "@/lib/animation/gsap";

type WorkflowContent = (typeof homeContent)[Locale]["workflow"];

export function SupplyWorkflow({
  content,
}: {
  content: WorkflowContent;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const { gsap, ScrollTrigger } = getGsap();
    const media = gsap.matchMedia();

    media.add(
      {
        desktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.desktop) {
          return;
        }

        const steps =
          root.querySelectorAll<HTMLElement>("[data-workflow-step]");
        const triggers = Array.from(steps).map((step, index) =>
          ScrollTrigger.create({
            trigger: step,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          }),
        );

        return () => triggers.forEach((trigger) => trigger.kill());
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="bg-warm-white py-[var(--section-space)]"
      ref={rootRef}
    >
      <Container>
        <div className="hidden grid-cols-12 gap-8 lg:grid">
          <div className="col-span-6">
            <div className="sticky top-[calc(var(--header-height)+2rem)]">
              <SectionHeading
                description={content.description}
                eyebrow={content.eyebrow}
                title={content.title}
              />
              <div className="relative mt-10 aspect-[1.16] overflow-hidden rounded-[var(--radius-image)] bg-charcoal">
                {content.items.map((step, index) => (
                  <Image
                    alt={step.image.alt}
                    className={`object-cover saturate-[0.58] transition-[opacity,transform] duration-700 ease-[var(--ease-standard)] ${
                      activeIndex === index
                        ? "scale-100 opacity-100"
                        : "scale-[1.025] opacity-0"
                    }`}
                    fill
                    key={step.title}
                    sizes="50vw"
                    src={step.image.src}
                    style={{
                      objectPosition: step.image.position,
                      zIndex: index,
                    }}
                  />
                ))}
                <div className="absolute inset-0 z-20 bg-[linear-gradient(180deg,transparent_55%,rgba(10,11,11,0.54)_100%)]" />
                <p className="absolute bottom-5 left-5 z-30 text-xs font-semibold tracking-[0.17em] text-warm-white uppercase">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(content.items.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>

          <ol className="col-span-5 col-start-8 border-t border-line">
            {content.items.map((step, index) => (
              <li
                className={`min-h-[43vh] border-b border-line py-[clamp(3rem,7vh,6rem)] transition-opacity duration-[var(--duration-interface)] ${
                  activeIndex === index ? "opacity-100" : "opacity-[0.38]"
                }`}
                data-workflow-step
                key={step.title}
              >
                <span className="text-xs font-semibold tracking-[0.17em] text-copper uppercase">
                  {content.stepLabel} {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-[clamp(2rem,3.5vw,4.2rem)] leading-[0.98] font-medium tracking-[-0.045em]">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:hidden">
          <SectionHeading
            description={content.description}
            eyebrow={content.eyebrow}
            title={content.title}
          />
          <ol className="mt-12 space-y-12">
            {content.items.map((step, index) => (
              <li className="border-t border-line pt-5" key={step.title}>
                <div className="relative aspect-[1.12] overflow-hidden rounded-[var(--radius-image)]">
                  <Image
                    alt={step.image.alt}
                    className="object-cover saturate-[0.58]"
                    fill
                    sizes="100vw"
                    src={step.image.src}
                    style={{ objectPosition: step.image.position }}
                  />
                </div>
                <span className="mt-5 block text-xs font-semibold tracking-[0.17em] text-copper uppercase">
                  {content.stepLabel} {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
