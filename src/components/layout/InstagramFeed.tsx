import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getInstagramPosts } from '@/lib/instagram';
import InstagramCarousel from './InstagramCarousel';

type Props = {
  limit?: number;
};

export default async function InstagramFeed({ limit = 8 }: Props) {
  const posts = await getInstagramPosts(limit);
  const t = await getTranslations('instagram');

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t('title')}
          </h2>
          <p className="text-gray-600 mt-2">{t('subtitle')}</p>
        </div>

        <Link
          href="https://www.instagram.com/centro_shalom_/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-medium text-sm hover:opacity-90 transition-opacity"
        >
          {t('handle')}
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </Link>
      </div>

      {/* ========================= */}
      {/* CAROUSEL (client component) */}
      {/* ========================= */}
      <InstagramCarousel posts={posts} />
    </section>
  );
}