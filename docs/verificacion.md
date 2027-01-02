# Verificación y entrega

## Comandos locales

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test
```

`npm test` ejecuta `next build`. No hay una suite unitaria configurada en los scripts actuales. La compilación puede necesitar acceso a Internet para las fuentes de Google usadas por `next/font`. Los errores de red o credenciales deben registrarse con su contexto.

Para revisar manualmente

```bash
npm run dev
```

Husky ejecuta `npm test` en el hook de pre-commit cuando está instalado. Ten en cuenta el tiempo de compilación al preparar commits.

## Lista de revisión

- Abre `/es` y `/en` y revisa portada, navegación, pie de página y páginas institucionales.
- Recorre las fichas de programas y comprueba que los detalles vacíos se oculten.
- Verifica el menú móvil, navegación con teclado y selector de idioma.
- Busca un término con tilde y cambia de idioma desde los resultados.
- Revisa el calendario antes, durante y después del último día de una actividad en horario de Chile. Comprueba el archivo y el estado sin próximas actividades.
- Comprueba el carrusel de Instagram, sus enlaces y el comportamiento sin credenciales.
- Inspecciona `/sitemap.xml`, `/robots.txt`, canonical y Open Graph usando el dominio del entorno.
- Comprueba que las imágenes locales carguen y que las remotas estén permitidas en `next.config.ts`.
- Revisa que no se hayan añadido datos personales ni secretos.

## Registro de entrega

Describe el alcance, los idiomas afectados, los comandos ejecutados y sus resultados en la solicitud de cambios. Incluye comprobaciones manuales y pendientes reales. La vista previa y la compilación de Vercel deben revisarse antes de integrar cambios de producción.
