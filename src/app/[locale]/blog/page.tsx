import { getAllPosts } from '@/lib/posts';
import { isValidLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {

  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const posts = await getAllPosts(locale);

  return (
    <div>
      <h1>Blog</h1>

      {posts.map(post => (
        <Link key={post.slug} href={`/${locale}/blog/${post.slug}`}>
          {post.meta.title}
        </Link>
      ))}
    </div>
  );
}

