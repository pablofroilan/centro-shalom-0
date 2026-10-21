import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { searchableRoutes } from '@/lib/search-index';
import { siteUrl } from '@/lib/site';

const urlFor = (locale: string, path: string) =>
  `${siteUrl}/${locale}${path === '/' ? '' : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return searchableRoutes.flatMap(({ href }) =>
    routing.locales.map((locale) => ({
      url: urlFor(locale, href),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, urlFor(l, href)]),
        ),
      },
    })),
  );
}