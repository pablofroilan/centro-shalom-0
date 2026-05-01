'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import Link from 'next/link';
import { InstagramPost } from '@/types/instagram';

type Props = {
  posts: InstagramPost[];
};

export default function InstagramCarousel({ posts }: Props) {
  // Configuración de Embla:
  // - loop: false (no es infinito, terminás al final)
  // - align: 'start' (las slides se alinean a la izquierda)
  // - dragFree: true (scroll libre, más natural en mobile)
  // - containScroll: 'trimSnaps' (no hay espacio vacío al final)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    dragFree: true,
    containScroll: 'keepSnaps',
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Funciones para los botones de navegación
  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  // Actualiza el estado de los botones (deshabilitados si no se puede scrollear)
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

    // Fallback: forzar un reInit después de 100ms por si las
    // mediciones iniciales fueron incorrectas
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
      {/* ========================= */}
      {/* VIEWPORT DE EMBLA */}
      {/* ========================= */}
      {/* py-2 da espacio para que la sombra de las cards no se corte */}
      {/* px-1 da espacio lateral mínimo */}
      <div className="overflow-hidden -mx-1" ref={emblaRef}>
        <div className="flex gap-4 py-2 px-1">
          {posts.map((post) => (
            <InstagramCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* ========================= */}
      {/* BOTONES DE NAVEGACIÓN */}
      {/* ========================= */}

      {/* Botón anterior */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Slide anterior"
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
        aria-label="Slide siguiente"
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

      {/* ========================= */}
      {/* HINT VISUAL EN MOBILE */}
      {/* ========================= */}
      <p className="md:hidden text-xs text-gray-500 text-center mt-4">
        Desliza para ver más →
      </p>
    </div>
  );
}

// ========================================
// CARD INDIVIDUAL (con imagen + descripción)
// ========================================
function InstagramCard({ post }: { post: InstagramPost }) {
  const imageUrl =
    post.media_type === 'VIDEO' && post.thumbnail_url
      ? post.thumbnail_url
      : post.media_url;

  // Formatear fecha en formato corto en español
  const formattedDate = new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(post.timestamp));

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
            alt={post.caption?.slice(0, 100) || 'Publicación de Instagram'}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 768px) 60vw, (max-width: 1024px) 45vw, 32vw"
            className="object-cover"
          />

          {/* Badge tipo de media */}
          {post.media_type !== 'IMAGE' && (
            <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {post.media_type === 'VIDEO' ? '▶ Video' : '◫ Galería'}
            </div>
          )}
        </div>

        {/* Caption + fecha */}
        <div className="p-4">
          <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
            {post.caption || 'Ver publicación en Instagram'}
          </p>
          <p className="text-xs text-gray-400 mt-3">{formattedDate}</p>
        </div>
      </Link>
    </div>
  );
}
