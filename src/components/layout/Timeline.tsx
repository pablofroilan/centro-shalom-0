'use client';

import { useTranslations } from 'next-intl';
import { Event } from '@/lib/events';
import TimelineItem from './TimelineItem';

type Props = {
  events: Event[];
};

export default function Timeline({ events }: Props) {
  const t = useTranslations('timeline');

  return (
    // El padding horizontal va en la section (no en el contenedor de la línea)
    // para que la línea y los puntos se alineen con el mismo borde.
    <section className="py-20 px-4">
      <h2 className="text-3xl font-bold text-center mb-16">{t('title')}</h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Línea: a la izquierda en mobile, al centro desde md */}
        <div className="absolute left-4 md:left-1/2 top-0 w-[2px] h-full bg-gray-300 -translate-x-1/2" />

        <div className="space-y-12 md:space-y-16">
          {events.map((event, index) => (
            <TimelineItem
              key={event.slug}
              event={event}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}