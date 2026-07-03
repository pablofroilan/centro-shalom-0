'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useFormatter } from 'next-intl';
import { InstagramPost } from '@/types/instagram';

type Props = {
  posts: InstagramPost[];
};

export default function InstagramCarousel({ posts }: Props) {
  const t = useTranslations('instagram');

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    dragFree: true,
    containScroll: 'keepSnaps',
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const handleImagesLoaded = () => {
      emblaApi.reInit();
    };

    const images = emblaApi.containerNode().querySelectorAll('img');

    images.forEach((img) => {
      if (img.complete) {
        handleImagesLoaded();
      } else {
        img.addEventListener('load', handleImagesLoaded, { once: true });
      }
    });

    const timer = setTimeout(() => {
      emblaApi.reInit();
    }, 100);

    emblaApi.on('init', onSelect);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      clearTimeout(timer);
      emblaApi.off('init', onSelect);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
      images.forEach((img) => {
        img.removeEventListener('load', handleImagesLoaded);
      });
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      {/* VIEWPORT DE EMBLA */}
      <div className="overflow-hidden -mx-1" ref={emblaRef}>
        <div className="flex gap-4 py-2 px-1">
          {posts.map((post) => (
            <InstagramCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Botón anterior */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label={t('prevSlide')}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity duration-200"
      >
        <svg
          className="w-5 h-5 text-gray-700"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Botón siguiente */}
      <button
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label={t('nextSlide')}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity duration-200"
      >
        <svg
          className="w-5 h-5 text-gray-700"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* HINT VISUAL EN MOBILE */}
      <p className="md:hidden text-xs text-gray-500 text-center mt-4">
        {t('swipeHint')}
      </p>
    </div>
  );
}

// ========================================
// CARD INDIVIDUAL
// ========================================
function InstagramCard({ post }: { post: InstagramPost }) {
  const t = useTranslations('instagram');
  const format = useFormatter();

  const imageUrl =
    post.media_type === 'VIDEO' && post.thumbnail_url
      ? post.thumbnail_url
      : post.media_url;

  // Fecha formateada según el locale activo (es → "5 may 2026", en → "May 5, 2026")
  const formattedDate = format.dateTime(new Date(post.timestamp), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      className="
        flex-[0_0_85%]
        sm:flex-[0_0_60%]
        md:flex-[0_0_45%]
        lg:flex-[0_0_32%]
        min-w-0
      "
    >
      <Link
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white rounded-xl overflow-hidden shadow-sm ring-1 ring-black/5 hover:shadow-md transition-shadow duration-300 h-full"
      >
        {/* Imagen */}
        <div className="relative aspect-square bg-gray-100">
          <Image
            src={imageUrl}
            alt={post.caption?.slice(0, 100) || t('altFallback')}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 768px) 60vw, (max-width: 1024px) 45vw, 32vw"
            className="object-cover"
          />

          {/* Badge tipo de media */}
          {post.media_type !== 'IMAGE' && (
            <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {post.media_type === 'VIDEO' ? t('badgeVideo') : t('badgeGallery')}
            </div>
          )}
        </div>

        {/* Caption + fecha */}
        <div className="p-4">
          <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
            {post.caption || t('viewPost')}
          </p>
          <p className="text-xs text-gray-400 mt-3">{formattedDate}</p>
        </div>
      </Link>
    </div>
  );
}