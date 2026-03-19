import { useRef, useEffect } from 'react';
import { formatDate } from '@/lib/format-date';
import { Event } from '@/lib/events';

export default function TimelineItem({
  event,
  locale,
  isLeft,
}: {
  event: Event;
  locale: string;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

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
      className={`
        relative flex items-center
        ${isLeft ? 'md:justify-start' : 'md:justify-end'}
        justify-start
        `}
    >
      {/* Punto */}
      <div className="absolute left-1/2 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-1/2 z-10" />

      {/* Card */}
      <div
        className={`
        w-full md:w-[45%]
         bg-white shadow-md rounded-lg p-6
        md:${isLeft ? 'mr-auto' : 'ml-auto'}
        `}
      >
        <time className="text-xs text-gray-500">
          {formatDate(event.date, locale)}
        </time>

        <h3 className="font-semibold text-lg mt-1">{event.title}</h3>

        <p className="text-sm text-gray-600 mt-2">{event.description}</p>
      </div>
    </div>
  );
}
