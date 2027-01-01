import InstagramFeed from '@/components/layout/InstagramFeed';
import HeroVideo from '@/components/layout/HeroVideo';
import Stats from '@/components/layout/Stats';
import TimelineSection from '@/components/layout/TimelineSection';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { createPageMetadata } from '@/lib/seo';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  return createPageMetadata({
    locale,
    path: '/',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('mission');

  return (
    <>
      <HeroVideo />
      <InstagramFeed limit={6} />
      <Stats />
      <TimelineSection />
      <div className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">{t('title')}</h2>
        <p className="text-gray-600">{t('description')}</p>
      </div>
    </>
  );
}