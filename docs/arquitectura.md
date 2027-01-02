# Arquitectura y rutas

## Organización

- `src/app/` contiene el App Router, el layout raíz, la redirección inicial y los endpoints de metadatos.
- `src/app/[locale]/` contiene las páginas en español e inglés y el layout localizado.
- `src/components/layout/` reúne navegación, héroes, páginas de programas, cronologías, Instagram y pie de página.
- `src/lib/` contiene acceso a contenido MDX, calendario, búsqueda, SEO e integración de Instagram.
- `src/i18n/` configura rutas, carga de mensajes y navegación localizada.
- `messages/` contiene los diccionarios `es.json` y `en.json`.
- `content/` almacena hitos históricos y archivos MDX de eventos y publicaciones.
- `public/` contiene imágenes, video y otros recursos públicos.
- `src/fonts/` incluye fuentes locales y sus licencias OFL.
- `scripts/` contiene utilidades de mantenimiento.

## Flujo de una página

El prefijo de idioma selecciona el diccionario mediante `src/i18n/request.ts`. El middleware de internacionalización aplica la configuración de `routing.ts`. El layout localizado valida el idioma, configura el proveedor de mensajes y monta la navegación y el pie de página.

Las páginas de servidor usan `getTranslations` y `setRequestLocale`. Los componentes interactivos usan `useTranslations` y, cuando corresponde, `useLocale`. Los segmentos de ruta se mantienen iguales para ambos idiomas.

La página de inicio incluye el video de portada, Instagram, estadísticas y el calendario. La misión institucional se presenta en `/vision`.

## Rutas públicas

Cada ruta se visita con `/es` o `/en` como prefijo.

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio |
| `/historia` | Historia e hitos MDX |
| `/vision` | Visión, misión y valores |
| `/areas-de-trabajo` | Áreas institucionales |
| `/equipo` | Equipo y roles colectivos |
| `/curso-de-lideres` | Curso de Líderes |
| `/transformacion-de-conflictos` | Transformación de conflictos |
| `/sanidad-de-traumas` | Sanidad de traumas |
| `/mediaccion` | Mediacción |
| `/conpaz` | CONPAZ |
| `/campamento-juvenil` | Campamento juvenil |
| `/retiro-hijos-de-pastores` | Retiro hijos de pastores |
| `/retiro-de-matrimonios` | Retiro de matrimonios |
| `/retiro-de-varones` | Retiro de varones |
| `/chales-de-oracion` | Chales de oración |
| `/creaccion` | Creacción |
| `/buscar?q=texto` | Resultados de búsqueda |

La ruta raíz redirige al idioma predeterminado. La detección de idioma también interviene en solicitudes sin prefijo mediante el middleware.

## Navegación y búsqueda

`Navbar.tsx` define los menús. `MobileMenu.tsx` presenta la navegación móvil. `src/lib/search-index.ts` mantiene la lista de rutas buscables y usa las traducciones de `search.items`. La búsqueda compara títulos y descripciones sin distinguir tildes o mayúsculas.

Para agregar una página pública, actualiza su ruta, sus claves en ambos diccionarios, la navegación pertinente y el índice de búsqueda. El sitemap utiliza ese índice, por lo que revisa también si la página debe indexarse. La búsqueda interna tiene instrucciones de no indexación.

## SEO

`src/lib/seo.ts` construye metadatos, canonical, alternates y Open Graph. `src/app/sitemap.ts` genera entradas por idioma a partir del índice de búsqueda. `src/app/robots.ts` publica la referencia al sitemap. `src/lib/site.ts` determina el dominio público.

## Límites actuales

Los lectores de `content/events` existen, pero el calendario visible utiliza `activity-calendar.ts`. Los archivos de `content/posts` y el script de traducción no implican que exista una ruta pública de blog. Revisa referencias antes de reutilizar estos módulos.
