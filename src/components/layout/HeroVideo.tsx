'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function HeroVideo() {
  const t = useTranslations('hero');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Respeta a quienes tienen "reducir movimiento" activado en su sistema
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      // Si el hero ya salió de pantalla no hace falta mover nada
      if (y > window.innerHeight) return;
      video.style.transform = `translate3d(0, ${y * 0.5}px, 0)`;
    };

    const onScroll = () => {
      // Máximo un cálculo por frame, sin importar cuántos eventos lleguen
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover -z-10 will-change-transform"
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('title')}</h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-200">
          {t('subtitle')}
        </p>
        <Link
          href="/historia"
          className="mt-8 bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-md font-semibold"
        >
          {t('button')}
        </Link>
      </div>
    </section>
  );
}