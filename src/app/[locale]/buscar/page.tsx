import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildSearchItems, filterSearchItems } from '@/lib/search-index';
import Image from 'next/image';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'search' });

  return {
    title: t('title'),
    robots: { index: false, follow: true },
  };
}

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { q } = await searchParams;

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'search' });
  const query = q?.trim() ?? '';

  const items = buildSearchItems(t);
  const results = query ? filterSearchItems(items, query) : [];

  return (
    // pt-32 compensa el navbar fixed, ya que esta página no tiene hero
    <div className=" min-h-screen px-6 py-16 pt-48 md:px-12 lg:px-24">
        {/* Imagen de fondo */}
      <Image
        src="/images/bienvenida.png"
        alt=""
        fill
        priority
        className="object-cover -z-10"
      />
      {/* Overlay oscuro para legibilidad del texto sobre la foto */}
      <div className="absolute inset-0 bg-black/70 -z-10" />

      <div className="relative max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-8 text-white">
          {query ? t('resultsFor', { query }) : t('placeholder')}
        </h1>

        {query && results.length === 0 && (
          <p className="text-gray-300">{t('noResults')}</p>
        )}

        <ul className="space-y-4">
          {results.map((item) => (
            <li key={item.key}>
              <Link
                href={item.href}
                className="block p-4 rounded-lg border border-white/20 bg-black/30 backdrop-blur-sm hover:border-blue-400 hover:bg-black/40 transition-colors duration-150"
              >
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-sm text-gray-300 mt-1">
                  {item.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}