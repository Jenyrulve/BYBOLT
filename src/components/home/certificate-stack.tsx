"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";
import { getGsap } from "@/lib/animation/gsap";

type CertificatesContent = (typeof homeContent)[Locale]["certificates"];
type Certificate = CertificatesContent["items"][number];

function DocumentSheet({
  certificate,
  content,
  enlarged = false,
}: {
  certificate: Certificate;
  content: CertificatesContent;
  enlarged?: boolean;
}) {
  return (
    <div
      className={`relative flex aspect-[0.72] flex-col overflow-hidden border border-ink/18 bg-[#fbfaf6] text-ink ${
        enlarged ? "w-full max-w-[32rem]" : "w-[min(72vw,22rem)]"
      }`}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <span className="text-[0.65rem] font-bold tracking-[0.18em]">
          VICHI
        </span>
        <span className="bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.12em] text-warm-white uppercase">
          {certificate.sampleLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="text-[0.64rem] font-semibold tracking-[0.16em] text-muted uppercase">
          {certificate.documentLabel}
        </p>
        <p className="mt-5 text-2xl leading-tight font-medium tracking-[-0.035em] sm:text-3xl">
          {certificate.title}
        </p>
        <div className="mt-8 space-y-3">
          <div className="h-px w-full bg-line" />
          <div className="h-px w-[88%] bg-line" />
          <div className="h-px w-[94%] bg-line" />
          <div className="h-px w-[62%] bg-line" />
        </div>
        <div className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-5">
          <div>
            <span className="block text-[0.58rem] tracking-[0.12em] text-muted uppercase">
              {content.statusLabel}
            </span>
            <span className="mt-2 block text-xs font-semibold">
              {content.previewOnlyLabel}
            </span>
          </div>
          <div>
            <span className="block text-[0.58rem] tracking-[0.12em] text-muted uppercase">
              {content.referenceLabel}
            </span>
            <span className="mt-2 block text-xs font-semibold">SAMPLE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateStack({
  content,
}: {
  content: CertificatesContent;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<Certificate | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!section || reducedMotion) {
      return;
    }

    const { gsap } = getGsap();
    const cards = section.querySelectorAll<HTMLElement>("[data-certificate]");
    const context = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        rotate: 0,
        stagger: 0.1,
        y: 45,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!selected) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();
    };
  }, [selected]);

  const openCertificate = (
    certificate: Certificate,
    button: HTMLButtonElement,
  ) => {
    openerRef.current = button;
    setSelected(certificate);
  };

  return (
    <>
      <section
        className="overflow-hidden bg-ivory py-[var(--section-space)]"
        ref={sectionRef}
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5" data-reveal>
              <SectionHeading
                description={content.description}
                eyebrow={content.eyebrow}
                title={content.title}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex snap-x gap-4 overflow-x-auto px-1 py-10 lg:relative lg:min-h-[37rem] lg:overflow-visible lg:py-0">
                {content.items.map((certificate, index) => (
                  <button
                    aria-label={`${content.viewLabel}: ${certificate.title}`}
                    className={`certificate-card shrink-0 snap-center text-left outline-none transition-[transform,filter] duration-[var(--duration-interface)] hover:z-20 hover:-translate-y-3 hover:rotate-0 focus-visible:z-20 focus-visible:-translate-y-3 focus-visible:rotate-0 lg:absolute lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                      index === 0
                        ? "lg:left-[38%] lg:-rotate-[7deg]"
                        : index === 1
                          ? "lg:left-1/2"
                          : "lg:left-[62%] lg:rotate-[7deg]"
                    }`}
                    data-certificate
                    key={certificate.id}
                    onClick={(event) =>
                      openCertificate(certificate, event.currentTarget)
                    }
                    style={{ zIndex: index + 1 }}
                    type="button"
                  >
                    <DocumentSheet certificate={certificate} content={content} />
                    <span className="mt-4 block max-w-[18rem] text-xs leading-5 text-muted lg:hidden">
                      {certificate.note}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {selected ? (
        <div
          aria-label={content.modalLabel}
          aria-modal="true"
          className="fixed inset-0 z-[var(--z-modal)] grid place-items-center overflow-y-auto bg-ink/88 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
          ref={dialogRef}
          role="dialog"
          tabIndex={-1}
        >
          <div className="relative my-8 grid w-full max-w-4xl gap-6 bg-ivory p-4 sm:grid-cols-[1fr_0.7fr] sm:p-8">
            <button
              aria-label={content.closeLabel}
              className="absolute right-3 top-3 z-10 grid size-11 place-items-center border border-line bg-warm-white text-xl transition-colors hover:border-burgundy hover:text-burgundy"
              onClick={() => setSelected(null)}
              ref={closeButtonRef}
              type="button"
            >
              ×
            </button>
            <DocumentSheet certificate={selected} content={content} enlarged />
            <div className="flex flex-col justify-end pb-2 pt-12">
              <p className="text-xs font-semibold tracking-[0.16em] text-burgundy uppercase">
                {selected.sampleLabel}
              </p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.035em]">
                {selected.title}
              </h3>
              <p className="mt-5 text-sm leading-6 text-muted">
                {selected.note}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
