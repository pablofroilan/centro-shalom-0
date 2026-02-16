import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';

const postsDir = path.join(process.cwd(), 'content/posts');

export async function generateStaticParams() {
  return fs.readdirSync(postsDir).map((file) => ({
    slug: file.replace(/\.mdx$/, ''),
  }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(postsDir, `${params.slug}.mdx`);

  if (!fs.existsSync(filePath)) notFound();

  const raw = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(raw);

  return (
    <article>
      <h1>{data.title}</h1>
      <p>{data.date}</p>
      <div>{content}</div>
    </article>
  );
}
