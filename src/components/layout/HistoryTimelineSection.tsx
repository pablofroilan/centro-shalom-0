import { getLocale } from 'next-intl/server';
//import { getAllEvents } from '@/lib/events';
import { getAllMilestones } from '@/lib/milestones';
import { Locale } from '@/i18n/routing';
import HistoryTimeline from './HistoryTimeline';

export default async function HistoryTimelineSection() {
  const locale = (await getLocale()) as Locale;
  const milestones = await getAllMilestones(locale);
  return <HistoryTimeline milestones={milestones} />;
}