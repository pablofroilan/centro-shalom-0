'use client';

import { useEffect, useRef } from 'react';
import { formatDate } from '@/lib/format-date';
import { Event } from '@/lib/events';
import TimelineItem from './TimelineItem';

type Props = {
  events: Event[];
  locale: string;
};

export default function Timeline({ events, locale }: Props) {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-16">
        Fechas Importantes
      </h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Línea central */}
        <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gray-300 transform -translate-x-1/2" />

        <div className="space-y-16">
          {events.map((event, index) => {
            const isLeft = index % 2 === 0;

            return (
              <TimelineItem
                key={event.slug}
                event={event}
                locale={locale}
                isLeft={isLeft}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
