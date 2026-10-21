import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import { z } from 'zod';
import { Locale } from '@/i18n/routing';

const eventsDir = path.join(process.cwd(), 'content/events');

const eventSchema = z.object({
  title: z.string(),
  date: z.string(),
  location: z.string(),
  description: z.string(),
  image: z.string().optional(),
});

export type EventMeta = z.infer<typeof eventSchema>;

export function getEventSlugs(locale: Locale) {
  const dir = path.join(eventsDir, locale);
  return fs.readdirSync(dir).map((file) => file.replace(/\.mdx$/, ''));
}

export async function getEventBySlug(locale: Locale, slug: string) {
  const filePath = path.join(eventsDir, locale, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(raw);

  const parsedMeta = eventSchema.parse(data);

  const { content: compiledContent } = await compileMDX({
    source: content,
    options: { parseFrontmatter: false },
  });

  return {
    slug,
    ...parsedMeta,
    content: compiledContent,
  };
}

export async function getAllEvents(locale: Locale) {
  const slugs = getEventSlugs(locale);

  const events = await Promise.all(
    slugs.map((slug) => getEventBySlug(locale, slug)),
  );

  return events
    .filter((e): e is NonNullable<typeof e> => e !== null)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export type Event = {
  slug: string;
  title: string;
  date: string;
  location: string;
  description?: string;
  image?: string;
  content: React.ReactNode;
};
