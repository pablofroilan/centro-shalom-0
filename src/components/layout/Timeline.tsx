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
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-16">{t('title')}</h2>
      <div className="relative max-w-5xl mx-auto">
        <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gray-300 transform -translate-x-1/2" />
        <div className="space-y-16">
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