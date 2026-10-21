'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormatter } from 'next-intl';
import { Event } from '@/lib/events';

export default function TimelineItem({
  event,
  isLeft,
}: {
  event: Event;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const format = useFormatter();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative flex items-center pl-10 md:pl-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
        isLeft ? 'md:justify-start' : 'md:justify-end'
      } ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      }`}
    >
      {/* Punto: sobre la línea (izquierda en mobile, centro desde md) */}
      <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full -translate-x-1/2 z-10" />

      {/* Card: en mobile deja 40px a la izquierda para la línea */}
      <div className="w-full md:w-[45%] bg-white shadow-md rounded-lg p-6">
        <time className="text-xs text-gray-500">
          {format.dateTime(new Date(event.date), {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
          })}
        </time>

        <h3 className="font-semibold text-lg mt-1">{event.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{event.description}</p>
      </div>
    </div>
  );
}