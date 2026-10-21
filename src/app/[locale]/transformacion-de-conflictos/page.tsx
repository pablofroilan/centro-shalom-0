import { getTranslations, setRequestLocale } from 'next-intl/server';
import ProgramPage from '@/components/layout/ProgramPage';
import { createMetadataFromNamespace } from '@/lib/seo';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({
    locale,
    path: '/transformacion-de-conflictos',
    namespace: 'programs.conflictTransformation',
  });
}

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('programs.conflictTransformation');
  const labels = await getTranslations('programs.labels');

  return (
    <ProgramPage
      heroTitle={t('heroTitle')}
      heroDescription={t('heroDescription')}
      image="/images/bienvenida.png"
      duration={t('duration')}
      modality={t('modality')}
      audience={t('audience')}
      body={t.raw('body') as string[]}
      labels={{
        duration: labels('duration'),
        modality: labels('modality'),
        audience: labels('audience'),
        cta: labels('cta'),
      }}
    />
  );
}