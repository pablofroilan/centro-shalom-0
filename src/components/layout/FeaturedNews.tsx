import { getAllPosts } from "@/lib/posts";
import FeaturedNewsCarousel from "./FeaturedNewsCarousel";
import { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

export default async function FeaturedNews({
  locale,
}: Props) {

  const posts = await getAllPosts(locale);

  const featured = posts.slice(0, 4).map((post) => ({
    slug: post.slug,
    title: post.meta.title,
    description: post.meta.description,
    image: post.meta.image ?? "/images/placeholder.jpg",
    date: post.meta.date,
  }));

  return (
    <FeaturedNewsCarousel
      posts={featured}
      locale={locale}
    />
  );
}
