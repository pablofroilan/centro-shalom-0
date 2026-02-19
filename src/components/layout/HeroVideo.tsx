"use client";

import { useEffect, useState } from "react";
import { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";

type Props = {
  locale: Locale;
};

export default function HeroVideo({ locale }: Props) {
  const [offset, setOffset] = useState(0);
  const dict = getDictionary(locale);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.5);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover -z-10"
        style={{ transform: `translateY(${offset}px)` }}
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="absolute inset-0 bg-black/60 -z-10" />

       <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {dict.hero.title}
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-200">
          {dict.hero.subtitle}
        </p>
        <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-md font-semibold">
          {dict.hero.button}
        </button>
      </div>
    </section>
  );
}
