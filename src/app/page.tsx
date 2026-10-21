import { redirect } from 'next/navigation';
import { defaultLocale } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  const metadata = await createPageMetadata({
    locale,
    path: '/',
    title: t('title'),
    description: t('subtitle'),
  });

  return { ...metadata, title: { absolute: t('title') } };
}

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
