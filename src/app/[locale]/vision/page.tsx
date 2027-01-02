import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import { createMetadataFromNamespace } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type InstitutionalValue = { title: string; description: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({ locale, path: '/vision', namespace: 'vision' });
}

export default async function VisionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('vision');
  const values = t.raw('values') as InstitutionalValue[];

  return (
    <>
      <PageHero title={t('heroTitle')} description={t('heroDescription')} image="/images/bienvenida.png" />
      <div className="mx-auto max-w-4xl space-y-12 px-6 py-16">
        <section>
          <h2 className="mb-4 text-3xl font-bold">{t('visionTitle')}</h2>
          <p className="text-lg leading-relaxed text-gray-700">{t('visionStatement')}</p>
        </section>
        <section>
          <h2 className="mb-4 text-3xl font-bold">{t('missionTitle')}</h2>
          <p className="text-lg leading-relaxed text-gray-700">{t('missionStatement')}</p>
        </section>
        <section>
          <h2 className="mb-6 text-3xl font-bold">{t('valuesTitle')}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <article key={value.title} className="rounded-xl bg-gray-50 p-6">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{value.title}</h3>
                <p className="leading-relaxed text-gray-700">{value.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}