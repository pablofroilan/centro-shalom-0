import { getAllEvents } from '@/lib/events';
import Timeline from './Timeline';
import { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
};

export default async function TimelineSection({ locale }: Props) {
  const events = await getAllEvents(locale);

  // opcional: limitar cantidad
  const timelineEvents = events.slice(0, 5);

  return <Timeline events={timelineEvents} locale={locale} />;
}
