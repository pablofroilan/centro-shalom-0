import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import MyAlert from '@/components/mdx/MyAlert';
import { compileMDX } from 'next-mdx-remote/rsc';
import { z } from 'zod';

function getPostsDir(locale: string) {
  return path.join(process.cwd(), `content/posts/`, locale);
}


const frontmatterSchema = z.object({
  title: z.string(),
  date: z.string(),
  description: z.string(),
  image: z.string().optional(),
});

export type PostMeta = z.infer<typeof frontmatterSchema>;

export function getPostSlugs(locale: string) {
  const postsDir = getPostsDir(locale);

  if (!fs.existsSync(postsDir)) return [];

  return fs.readdirSync(postsDir)
    .filter(file => file.endsWith('.mdx'))
    .map(file => file.replace(/\.mdx$/, ''));
}


export async function getPostBySlug(locale: string, slug: string) {
  const postsDir = getPostsDir(locale);

  const filePath = path.join(postsDir, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(raw);

  console.log("DEBUG slug:", slug);
console.log("DEBUG locale:", locale);
console.log("DEBUG filePath:", filePath);
console.log("DEBUG frontmatter:", data);

  const parsedMeta = frontmatterSchema.parse(data);

  const { content: compiledContent } = await compileMDX({
    source: content,
    options: { parseFrontmatter: false },
    components: {
        MyAlert,
    },
  });

  return {
    slug,
    meta: parsedMeta,
    content: compiledContent,
  };
}

export async function getAllPosts(locale: string) {
  const slugs = getPostSlugs(locale);

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await getPostBySlug(locale, slug);
      return post;
    }),
  );

  return posts
    .filter((post) => post !== null)
    .sort((a, b) => {
      return (
        new Date(b!.meta.date).getTime() -
        new Date(a!.meta.date).getTime()
      );
    });
}

