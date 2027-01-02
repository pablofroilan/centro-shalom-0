import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import WorkAreaCard from '@/components/layout/WorkAreaCard';
import { createMetadataFromNamespace } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type WorkArea = { title: string; description: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({ locale, path: '/areas-de-trabajo', namespace: 'workAreas' });
}

export default async function AreasDeTrabajoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('workAreas');
  const areas = t.raw('areas') as WorkArea[];

  return (
    <>
      <PageHero title={t('heroTitle')} description={t('heroDescription')} image="/images/bienvenida.png" />
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {areas.map((area, index) => (
            <WorkAreaCard key={area.title} index={index} title={area.title} description={area.description} />
          ))}
        </div>
      </section>
    </>
  );
}