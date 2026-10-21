import createMiddleware from 'next-intl/middleware'
import { routing } from '@/i18n/routing'

export default createMiddleware({

  // idiomas soportados
  locales: routing.locales,

  // idioma por defecto
  defaultLocale: routing.defaultLocale,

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
