import { getFormatter, getTranslations } from 'next-intl/server';
import { Event } from '@/lib/milestones';

type Props = {
  milestones: Event[];
};

export default async function HistoryTimeline({ milestones }: Props) {
  const t = await getTranslations('historyTimeline');
  const format = await getFormatter();

  return (
    <section className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">{t('title')}</h2>

      {/* max-w-3xl: mismo ancho que la prosa de la página de Historia */}
      <ol className="relative max-w-3xl mx-auto border-l-2 border-gray-200 space-y-10">
        {milestones.map((milestone) => (
          <li key={milestone.slug} className="relative pl-8">
            {/* Punto centrado sobre el borde (9px = mitad del punto + mitad del borde) */}
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white"
            />

            <time
              dateTime={milestone.date}
              className="text-sm font-semibold text-blue-600"
            >
              {format.dateTime(new Date(milestone.date), {
                year: 'numeric',
                month: 'long',
                timeZone: 'UTC',
              })}
            </time>

            <h3 className="font-semibold text-lg text-gray-900 mt-1">
              {milestone.title}
            </h3>
            <p className="text-gray-600 mt-2 leading-relaxed">
              {milestone.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}