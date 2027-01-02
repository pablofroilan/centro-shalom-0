'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import localFont from 'next/font/local';

// Fuentes provisionales para comparar con la marca original.
const wordmarkFont = localFont({
  src: '../../fonts/EBGaramond.ttf',
  weight: '400 800',
  display: 'swap',
});
const mottoFont = localFont({
  src: '../../fonts/KaushanScript.ttf',
  weight: '400',
  display: 'swap',
});

export default function HeroVideo() {
  const t = useTranslations('hero');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      video.style.transform = `translate3d(0, ${y * 0.5}px, 0)`;
    };

    const onScroll = () => {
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
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white">
        <div className="drop-shadow-lg">
          <h1 className={`${wordmarkFont.className} text-5xl font-medium tracking-[0.12em] sm:text-7xl md:text-8xl`}>
            {t('wordmark')}
          </h1>
          <p className={`${mottoFont.className} mt-4 text-3xl sm:text-5xl md:text-6xl`}>
            {t('motto')}
          </p>
        </div>
      </div>
    </section>
  );
}