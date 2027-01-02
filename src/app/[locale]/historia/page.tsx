import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import { createMetadataFromNamespace } from '@/lib/seo';
import HistoryTimelineSection from '@/components/layout/HistoryTimelineSection';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({
    locale,
    path: '/historia',
    namespace: 'historia',
  });
}

export default async function HistoriaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('historia');
  const paragraphs = t.raw('body') as string[];

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        description={t('heroDescription')}
        image="/images/bienvenida.png"
      />

      <section aria-labelledby="history-introduction" className="px-6 py-16 max-w-3xl mx-auto">
        <h2 id="history-introduction" className="text-3xl font-bold mb-6">
          {t('introTitle')}
        </h2>
        <div className="space-y-6">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
      <HistoryTimelineSection />
    </>
  );
}