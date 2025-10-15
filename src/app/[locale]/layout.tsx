import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import GlobalLayout from "@/components/layout/GlobalLayout";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { ScrollToTop } from "@/components/custom/button/ScrollToTop";
import { ArrowUpToLine } from "lucide-react";
import QueryProvider from "@/context/query-provider";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <GlobalLayout locale={locale}>
      <QueryProvider>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </QueryProvider>

      <ScrollToTop minHeight={20} scrollTo={0} className='fixed right-4 bottom-4 rounded-full'>
        <ArrowUpToLine />
      </ScrollToTop>
    </GlobalLayout>
  );
}
