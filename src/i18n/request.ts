import {getRequestConfig} from 'next-intl/server'
import {getDictionary} from '@/lib/getDictionary'
import {locales} from '@/lib/i18n'

export default getRequestConfig(async ({locale}) => {

  if (!locale || !locales.includes(locale as any)) {
    locale = 'es'
  }

  const messages = await getDictionary(locale as any)

  return {
    locale,
    messages
  }
})
