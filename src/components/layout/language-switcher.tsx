'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { routing } from '@/i18n/routing'

export default function LanguageSwitcher() {

  const pathname = usePathname()
  const router = useRouter()
  const currentLocale = useLocale()

  function switchLanguage(locale: string) {

    if (locale === currentLocale) return

    const segments = pathname.split('/')

    segments[1] = locale

    router.replace(segments.join('/'))
  }

  return (
    <select
      value={currentLocale}
      onChange={e => switchLanguage(e.target.value)}
    >
      {routing.locales.map(locale => (
        <option key={locale} value={locale}>
          {locale.toUpperCase()}
        </option>
      ))}
    </select>
  )
}
