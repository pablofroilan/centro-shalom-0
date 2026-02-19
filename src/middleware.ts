import createMiddleware from 'next-intl/middleware'
import {locales, defaultLocale} from '@/lib/i18n'

export default createMiddleware({

  // idiomas soportados
  locales,

  // idioma por defecto
  defaultLocale,

  // detecta idioma automáticamente
  localeDetection: true

})

export const config = {

  // aplica middleware a todas las rutas excepto:
  matcher: [

    /*
     excluye:
     - api
     - _next
     - archivos estáticos
     - imágenes
    */

    '/((?!api|_next|_vercel|.*\\..*).*)'

  ]
}
