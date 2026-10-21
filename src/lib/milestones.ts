import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import { z } from 'zod';
import { Locale } from '@/i18n/routing';

const milestonesDir = path.join(process.cwd(), 'content/milestones');

const milestoneSchema = z.object({
  title: z.string(),
  date: z.string(),
  location: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
});

export type MilestoneMeta = z.infer<typeof milestoneSchema>;

export function getMilestoneSlugs(locale: Locale) {
  const dir = path.join(milestonesDir, locale);
  return fs.readdirSync(dir).map((file) => file.replace(/\.mdx$/, ''));
}

export async function getMilestoneBySlug(locale: Locale, slug: string) {
  const filePath = path.join(milestonesDir, locale, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(raw);

  const parsedMeta = milestoneSchema.parse(data);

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

export async function getAllMilestones(locale: Locale) {
  const slugs = getMilestoneSlugs(locale);

  const milestones = await Promise.all(
    slugs.map((slug) => getMilestoneBySlug(locale, slug)),
  );

  return milestones
    .filter((m): m is NonNullable<typeof m> => m !== null)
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
