'use client';

import { useRef, useEffect } from 'react';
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
  const format = useFormatter();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('opacity-100', 'translate-y-0');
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
      className={`
        relative flex items-center
        ${isLeft ? 'md:justify-start' : 'md:justify-end'}
        justify-start
      `}
    >
      <div className="absolute left-1/2 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-1/2 z-10" />
      <div
        className={`
          w-full md:w-[45%]
          bg-white shadow-md rounded-lg p-6
          ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}
        `}
      >
        <time className="text-xs text-gray-500">
          {format.dateTime(new Date(event.date), {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
        <h3 className="font-semibold text-lg mt-1">{event.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{event.description}</p>
      </div>
    </div>
  );
}