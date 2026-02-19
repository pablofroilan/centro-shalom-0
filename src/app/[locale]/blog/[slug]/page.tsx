import { getPostBySlug } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n';

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {

  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const post = await getPostBySlug(locale, slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="prose mx-auto py-10">
      <h1>{post.meta.title}</h1>
      {post.content}
    </article>
  );
}
