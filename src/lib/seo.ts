import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

const OG_LOCALES: Record<string, string> = {
  es: 'es_CL',
  en: 'en_US',
};

// path: '/' para la home, o '/historia', '/equipo', etc.
function localizedPath(locale: string, path: string) {
  return `/${locale}${path === '/' ? '' : path}`;
}

type PageMetadataParams = {
  locale: string;
  path: string;
  title: string;
  description?: string;
};

export async function createPageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadataParams): Promise<Metadata> {
  const hero = await getTranslations({ locale, namespace: 'hero' });

  // hreflang: una entrada por idioma + x-default.
  // x-default apunta a /en, coherente con la decisión de que los
  // idiomas no soportados caigan en inglés.
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = localizedPath(l, path);
  }
  languages['x-default'] = localizedPath('en', path);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages,
    },
    // Next reemplaza el objeto openGraph completo (no lo fusiona con el
    // del layout), por eso siteName e images se repiten acá.
    openGraph: {
      type: 'website',
      siteName: hero('title'),
      title,
      description,
      url: localizedPath(locale, path),
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
      images: [{ url: '/images/bienvenida.png' }],
    },
  };
}

// Atajo para páginas cuyo hero tiene heroTitle / heroDescription
// en el namespace indicado (todas las páginas internas).
export async function createMetadataFromNamespace({
  locale,
  path,
  namespace,
}: {
  locale: string;
  path: string;
  namespace: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  return createPageMetadata({
    locale,
    path,
    title: t('heroTitle'),
    description: t('heroDescription'),
  });
}