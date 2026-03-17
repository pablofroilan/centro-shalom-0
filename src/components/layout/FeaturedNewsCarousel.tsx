"use client";

import { useEffect, useRef, useState } from "react";
import { formatDate } from "../../lib/format-date";
import Image from "next/image";
import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
};

type Props = {
  posts: Post[];
  locale: string;
};

export default function FeaturedNewsCarousel({ posts, locale }: Props) {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const slideCount = posts.length;

  function next() {
    setIndex((prev) => (prev + 1) % slideCount);
  }

  function prev() {
    setIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }

  function goTo(i: number) {
    setIndex(i);
  }

  // Autoplay
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      next();
    }, 5000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [index]);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      {/* Título */}
      <h2 className="text-3xl font-bold mb-10 text-center">
        {locale === 'es'
          ? 'Noticias Destacadas'
          : 'Featured News'}
      </h2>

      {/* Carousel container */}
      <div className="relative overflow-hidden rounded-xl">

        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {posts.map((post) => (
            <div
              key={post.slug}
              className="min-w-full"
            >
              <Link href={`/${locale}/blog/${post.slug}`}>

                <div className="relative h-[420px] w-full">

                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-end">

                    <div className="p-8 text-white max-w-xl">

                      <time
                        className="block text-xs uppercase tracking-wider opacity-80 mb-1"
                        dateTime={post.date}
                      >
                        {formatDate(post.date, locale)}
                      </time>

                      <h3 className="text-2xl font-bold mb-2">
                        {post.title}
                      </h3>

                      <p className="text-sm opacity-90">
                        {post.description}
                      </p>

                    </div>

                  </div>

                </div>

              </Link>
            </div>
          ))}
        </div>

        {/* Botón izquierda */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white px-3 py-2 rounded"
        >
          ←
        </button>

        {/* Botón derecha */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white px-3 py-2 rounded"
        >
          →
        </button>

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-6">

        {posts.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-3 w-3 rounded-full transition ${
              i === index
                ? "bg-black"
                : "bg-gray-300"
            }`}
          />
        ))}

      </div>

    </section>
  );
}