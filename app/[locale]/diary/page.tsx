import { notFound } from "next/navigation";
import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function DiaryPage({ params }: Props) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const t = useTranslations("diary");

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="text-lg font-medium">{t("emptyStateTitle")}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">
        {t("emptyStateDescription")}
      </p>
      <Link href="/diary/new" className={buttonVariants()}>
        {t("newEntry")}
      </Link>
    </div>
  );
}
