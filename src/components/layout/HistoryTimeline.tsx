import { getFormatter, getTranslations } from 'next-intl/server';
import type { Event } from '@/lib/milestones';

type Props = {
  milestones: Event[];
};

export default async function HistoryTimeline({ milestones }: Props) {
  const t = await getTranslations('historyTimeline');
  const format = await getFormatter();
  const years = new Map<number, Event[]>();

  for (const milestone of milestones) {
    const year = new Date(milestone.date).getUTCFullYear();
    const group = years.get(year) ?? [];
    group.push(milestone);
    years.set(year, group);
  }

  return (
    <section aria-labelledby="history-timeline" className="bg-gray-50 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 id="history-timeline" className="text-3xl font-bold mb-8">
          {t('title')}
        </h2>
        <div className="space-y-3">
          {Array.from(years.entries()).map(([year, events], index) => (
            <details key={year} open={index === 0} className="rounded-xl bg-white ring-1 ring-black/5">
              <summary className="cursor-pointer px-5 py-4 text-lg font-semibold text-gray-900">
                {year} <span className="ml-2 text-sm font-normal text-gray-600">{t('count', { count: events.length })}</span>
              </summary>
              <ol className="space-y-6 px-5 pb-6 sm:px-8">
                {events.map((milestone) => (
                  <li key={milestone.slug} className="border-l-2 border-blue-200 pl-5">
                    <time dateTime={milestone.date} className="text-sm font-semibold text-blue-700">
                      {format.dateTime(new Date(milestone.date), { month: 'long', timeZone: 'UTC' })}
                    </time>
                    <h3 className="mt-1 font-semibold text-gray-900">{milestone.title}</h3>
                    {milestone.description && (
                      <p className="mt-2 text-gray-600 leading-relaxed">{milestone.description}</p>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}