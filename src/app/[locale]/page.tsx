//import FeaturedNews from '@/components/layout/FeaturedNews';
import InstagramFeed from '@/components/layout/InstagramFeed';
import HeroVideo from '@/components/layout/HeroVideo';
import Stats from '@/components/layout/Stats';
import FeaturedEvents from '@/components/layout/FeaturedEvents';
import TimelineSection from '@/components/layout/TimelineSection';
import { isValidLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }
  return (
    <>
      <HeroVideo locale={locale} />
      {/*<FeaturedNews locale={locale} />*/}
      <InstagramFeed limit={6} />
      <Stats />
      <TimelineSection locale={locale} />
      {/*<FeaturedEvents locale={locale}/> */}
      <main className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          {locale === 'es' ? 'Nuestra Misión' : 'Our Mission'}
        </h2>
        <p className="text-gray-600">
          {locale === 'es'
            ? 'Somos una comunidad de fe comprometida con el amor, la compasión y el servicio a los demás. Nuestra misión es compartir el mensaje de esperanza y redención a través de Jesucristo, promoviendo valores cristianos y apoyando a nuestra comunidad local e internacional.'
            : 'We are a community of faith committed to love, compassion, and service to others. Our mission is to share the message of hope and redemption through Jesus Christ, promoting Christian values and supporting our local and international community.'}
        </p>
      </main>
    </>
  );
}
