import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import { createMetadataFromNamespace } from '@/lib/seo';
import InlineMarkdown from '@/components/layout/InlineMarkdown';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({
    locale,
    path: '/vision',
    namespace: 'vision',
  });
}

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function VisionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('vision');
  const paragraphs = t.raw('body') as string[];

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        description={t('heroDescription')}
        image="/images/bienvenida.png"
      />

      <div className="px-6 py-20 max-w-3xl mx-auto">
        <div className="space-y-6">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed">
              <InlineMarkdown>{paragraph}</InlineMarkdown>
            </p>
          ))}
        </div>
      </div>
    </>
  );
}