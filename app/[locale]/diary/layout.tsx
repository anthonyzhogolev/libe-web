import { notFound, redirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { EntryList } from "@/components/entries/entry-list";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { listEntries } from "@/lib/api/entries";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function DiaryLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "diary" });

  const data = await listEntries();
  if (!data) {
    redirect(`/${locale}/login`);
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl">
      <aside className="flex w-full flex-col border-r md:w-80 lg:w-96">
        <div className="flex items-center justify-between gap-2 border-b p-4">
          <h1 className="text-xl font-semibold">{t("title")}</h1>
          <Link href="/diary/new" className={buttonVariants({ size: "sm" })}>
            {t("newEntry")}
          </Link>
        </div>
        <EntryList entries={data.items} locale={locale} />
      </aside>
      <section className="hidden flex-1 md:flex md:flex-col">{children}</section>
    </div>
  );
}
