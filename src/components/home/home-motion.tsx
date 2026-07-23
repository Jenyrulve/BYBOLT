"use client";

import { useLayoutEffect, useRef } from "react";

import { getGsap } from "@/lib/animation/gsap";

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!root || reducedMotion) {
      return;
    }

    const { gsap } = getGsap();
    const context = gsap.context(() => {
      gsap.to("[data-hero-content]", {
        opacity: 0.18,
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-home-hero]",
          start: "top top",
          end: "bottom 28%",
          scrub: 0.6,
        },
      });

      gsap.to("[data-hero-curtain]", {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-home-hero]",
          start: "72% bottom",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
            y: 0,
          },
        );
      });
    }, root);

    return () => context.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
