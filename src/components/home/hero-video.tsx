import { BackgroundVideo } from "@/components/media/background-video";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { homeContent } from "@/content/home-content";
import type { Locale } from "@/i18n/config";

type HeroContent = (typeof homeContent)[Locale]["hero"];

export function HeroVideo({
  content,
  locale,
}: {
  content: HeroContent;
  locale: Locale;
}) {
  return (
    <section
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-ink text-warm-white"
      data-home-hero
    >
      <BackgroundVideo
        alt={content.video.poster.alt}
        poster={content.video.poster.src}
        posterPosition={content.video.poster.position}
        priority
        sources={content.video.sources}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,11,11,0.94)_0%,rgba(10,11,11,0.72)_48%,rgba(10,11,11,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,11,0.42)_0%,transparent_28%,rgba(10,11,11,0.62)_100%)]" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[24vh] bg-[linear-gradient(180deg,transparent_0%,var(--color-ivory)_100%)] opacity-0"
        data-hero-curtain
      />

      <Container className="relative z-10 flex min-h-[100svh] items-end pb-[clamp(4.5rem,9vh,7.5rem)] pt-[calc(var(--header-height)+4rem)] sm:items-center sm:pb-16">
        <div className="max-w-[74rem]" data-hero-content>
          <p className="text-[length:var(--type-label)] font-semibold tracking-[0.22em] text-stone uppercase">
            {content.eyebrow}
          </p>
          <h1 className="mt-6 max-w-[15ch] text-[clamp(3.25rem,8vw,8.2rem)] leading-[0.88] font-medium tracking-[-0.062em]">
            <span className="block">{content.title}</span>
            <span className="font-editorial mt-1 block font-normal italic text-stone">
              {content.titleAccent}
            </span>
          </h1>
          <div className="mt-8 grid max-w-5xl gap-7 border-t border-white/24 pt-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-2xl text-[length:var(--type-lead)] leading-[1.55] text-white/72">
              {content.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                href={`/${locale}/products`}
                icon="↗"
                surface="dark"
                variant="primary"
              >
                {content.primaryCta}
              </Button>
              <Button
                href={`/${locale}/request-a-quote`}
                icon="↗"
                surface="dark"
                variant="secondary"
              >
                {content.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-6 right-[var(--content-gutter)] z-20 hidden items-center gap-3 text-[0.6875rem] tracking-[0.2em] text-white/46 uppercase md:flex">
        <span>{content.scrollLabel}</span>
        <span aria-hidden="true" className="h-10 w-px bg-white/35" />
      </div>
    </section>
  );
}
