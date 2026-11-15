import { getTranslations, setRequestLocale } from "next-intl/server";
import { Locale } from "@/app/lib/types/general-types";
import { LegalContent, LegalPage } from "@/components/legals/legal-page";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("PrivacyPolicy");

  const content: LegalContent = {
    title: t("title"),
    updated: t("updated"),
    intro: t("intro"),
    sections: t.raw("sections"),
  };

  return <LegalPage locale={locale} content={content} />;
}