import { LegalPlaceholder } from "@/components/marketing/legal-placeholder";
import type { LocaleParams } from "@/i18n/routing";
import { getRequestLocale } from "@/i18n/routing";

export default async function PrivacyPage({ params }: { params: LocaleParams }) {
  return <LegalPlaceholder locale={await getRequestLocale(params)} type="privacy" />;
}
