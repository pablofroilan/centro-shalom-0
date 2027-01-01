'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroVideo() {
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

      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <div className="w-[min(76vw,560px)] rounded-2xl bg-white/95 p-3 shadow-2xl backdrop-blur-sm sm:p-5">
          <Image
            src="/logo/Logo.png"
            alt="Centro Shalom — Un Lugar de Reencuentro"
            width={2550}
            height={2364}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}