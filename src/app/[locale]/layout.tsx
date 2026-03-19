import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer"
import { getDictionary } from "@/lib/getDictionary";
import { isValidLocale, Locale } from "@/lib/i18n";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {

  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const messages = getDictionary(locale as Locale);

  return (
    <>
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Navbar locale={locale} />
      <main>{children}</main>
      <Footer />
    </NextIntlClientProvider>
    </>
  );
}
