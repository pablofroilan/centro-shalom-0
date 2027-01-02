# Operación, Instagram y Vercel

## Variables de entorno

Configúralas en el entorno correspondiente de Vercel o en un archivo local ignorado por Git. No compartas valores reales en incidencias, capturas ni commits.

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL HTTPS pública preferida para metadatos, sitemap y robots. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Dominio de producción que Vercel puede proporcionar como respaldo. |
| `INSTAGRAM_USER_ID` | Identificador de la cuenta consultada. |
| `INSTAGRAM_ACCESS_TOKEN` | Token inicial de Instagram o respaldo cuando Redis no lo proporciona. |
| `UPSTASH_REDIS_REST_URL` | URL REST usada por el cliente de Upstash. |
| `UPSTASH_REDIS_REST_TOKEN` | Credencial REST de Upstash. |
| `CRON_SECRET` | Secreto Bearer requerido por el endpoint de renovación. |

Sin URL pública explícita ni dominio de producción disponible, `site.ts` usa localhost. Verifica `/sitemap.xml`, `/robots.txt` y los canonical después de desplegar. Cuando exista el dominio definitivo, configura `NEXT_PUBLIC_SITE_URL` y vuelve a desplegar.

## Instagram

`src/lib/instagram.ts` solicita publicaciones a Graph API y configura una revalidación de una hora. Si faltan credenciales o falla la solicitud, devuelve publicaciones de ejemplo. Comprueba que esos ejemplos sean adecuados antes de publicar. La interfaz del carrusel está en `InstagramCarousel.tsx`.

`src/lib/instagram-token.ts` lee primero `instagram:access_token` de Redis y luego la variable de entorno. Guarda el token renovado y su expiración en `instagram:token_expires_at` en milisegundos. No expongas estas claves con sus valores.

El cron definido en `vercel.json` llama a `/api/cron/refresh-instagram-token` a las 06:00 UTC cada día. La ruta exige `Authorization: Bearer <CRON_SECRET>`. Comprueba la salud del token y lo renueva cuando faltan menos de diez días o aún no hay expiración guardada, siempre que el token esté sano.

Si Instagram deja de mostrar publicaciones, revisa los registros con el prefijo `[INSTAGRAM_TOKEN_ALERT]`, el estado de Redis y las variables del entorno desplegado. Un token inválido requiere regeneración autorizada en Meta. Evita copiar cuerpos de errores o URLs que puedan contener credenciales. El endpoint puede responder que no renovó cuando el token está enfermo, por lo que conviene revisar también los registros y el estado indicado.

## Despliegue

1. Instala dependencias con `npm ci` y ejecuta las verificaciones de la guía correspondiente.
2. Abre una solicitud de cambios y revisa la vista previa de Vercel.
3. Confirma variables del entorno, dominio, cron y acceso a Redis. Los entornos de vista previa pueden requerir valores propios.
4. Integra los cambios mediante el proceso autorizado del proyecto.
5. Revisa la URL de producción, ambos idiomas, Instagram, calendario, sitemap y robots.

Los cambios de variables de entorno pueden requerir un nuevo despliegue. No compartas secretos para diagnosticar problemas. Consulta el panel de Vercel y los registros con acceso autorizado.
