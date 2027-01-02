import { connection } from 'next/server';
import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { activities, formatActivityDate, todayInChile } from '@/lib/activity-calendar';

export default async function TimelineSection() {
  // Evaluar el día en cada solicitud para que las actividades pasen al archivo automáticamente.
  await connection();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: 'timeline' });
  const today = todayInChile();
  const upcoming = activities.filter((item) => item.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
  const archived = activities.filter((item) => item.end < today)
    .sort((a, b) => b.start.localeCompare(a.start));

  function renderActivities(items: typeof activities) {
    return (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={`${item.start}-${item.title.es}`} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <time dateTime={item.start} className="text-sm font-medium text-blue-700">
              {formatActivityDate(item.start, item.end, locale)}
            </time>
            <h3 className="mt-2 text-lg font-semibold text-gray-900">{item.title[locale]}</h3>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className="bg-gray-50 px-6 py-16" aria-labelledby="activity-calendar-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="activity-calendar-title" className="mb-8 text-3xl font-bold">{t('title')}</h2>
        <h3 className="mb-4 text-xl font-semibold">{t('upcoming')}</h3>
        {upcoming.length ? renderActivities(upcoming) : <p className="text-gray-600">{t('empty')}</p>}
        {archived.length > 0 && (
          <details className="mt-10">
            <summary className="cursor-pointer font-semibold text-gray-700">{t('archive')} ({archived.length})</summary>
            <div className="mt-5">{renderActivities(archived)}</div>
          </details>
        )}
      </div>
    </section>
  );
}
