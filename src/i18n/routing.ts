import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'always',
  localeDetection: true,
});

export const defaultLocale = routing.defaultLocale;

export type Locale = (typeof routing.locales)[number];