import { getLocale } from 'next-intl/server';
import { getAllEvents } from '@/lib/events';
import { Locale } from '@/i18n/routing';
import Timeline from './Timeline';

export default async function TimelineSection() {
  const locale = (await getLocale()) as Locale;
  const events = await getAllEvents(locale);
  const timelineEvents = events.slice(0, 5);
  return <Timeline events={timelineEvents} />;
}