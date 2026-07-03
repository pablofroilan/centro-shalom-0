//import FeaturedNews from '@/components/layout/FeaturedNews';
import InstagramFeed from '@/components/layout/InstagramFeed';
import HeroVideo from '@/components/layout/HeroVideo';
import Stats from '@/components/layout/Stats';
import FeaturedEvents from '@/components/layout/FeaturedEvents';
import TimelineSection from '@/components/layout/TimelineSection';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  console.log('[page debug] locale recibido:', locale);
  setRequestLocale(locale);
  const t = await getTranslations('mission');

  return (
    <>
      <HeroVideo />
      {/*<FeaturedNews />*/}
      <InstagramFeed limit={6} />
      <Stats />
      <TimelineSection />
      {/*<FeaturedEvents /> */}
      <main className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">{t('title')}</h2>
        <p className="text-gray-600">{t('description')}</p>
      </main>
    </>
  );
}