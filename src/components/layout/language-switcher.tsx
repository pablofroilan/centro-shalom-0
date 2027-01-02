'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { routing, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  function switchLanguage(locale: Locale) {
    if (locale === currentLocale) return;

    const segments = pathname.split('/');
    segments[1] = locale;
    const { search, hash } = window.location;
    router.replace(`${segments.join('/')}${search}${hash}`);
  }

  return (
    <select
      aria-label={currentLocale === 'es' ? 'Idioma' : 'Language'}
      value={currentLocale}
      onChange={(e) => switchLanguage(e.target.value as Locale)}
    >
      {routing.locales.map((locale) => (
        <option key={locale} value={locale}>
          {locale.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
