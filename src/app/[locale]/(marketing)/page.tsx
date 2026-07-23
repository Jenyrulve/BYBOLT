import { BrandStory } from "@/components/home/brand-story";
import { CertificateStack } from "@/components/home/certificate-stack";
import { FeaturedProducts } from "@/components/home/featured-products";
import { FinalQuoteCta } from "@/components/home/final-quote-cta";
import { HeroVideo } from "@/components/home/hero-video";
import { HomeMotion } from "@/components/home/home-motion";
import { IndustryGallery } from "@/components/home/industry-gallery";
import { MaterialSelector } from "@/components/home/material-selector";
import { QualityDocumentation } from "@/components/home/quality-documentation";
import { SupplyWorkflow } from "@/components/home/supply-workflow";
import { homeContent } from "@/content/home-content";
import type { LocaleParams } from "@/i18n/routing";
import { getRequestLocale } from "@/i18n/routing";

export default async function HomePage({ params }: { params: LocaleParams }) {
  const locale = await getRequestLocale(params);
  const content = homeContent[locale];

  return (
    <main className="flex-1 overflow-clip" id="main-content" tabIndex={-1}>
      <HomeMotion>
        <HeroVideo content={content.hero} locale={locale} />
        <BrandStory content={content.brandStory} />
        <FeaturedProducts content={content.products} locale={locale} />
        <MaterialSelector content={content.materials} locale={locale} />
        <QualityDocumentation content={content.quality} />
        <CertificateStack content={content.certificates} />
        <IndustryGallery content={content.industries} />
        <SupplyWorkflow content={content.workflow} />
        <FinalQuoteCta content={content.finalCta} locale={locale} />
      </HomeMotion>
    </main>
  );
}
