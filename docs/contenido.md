# Edición de contenido y calendario

## Textos institucionales

Edita los pares de claves en `messages/es.json` y `messages/en.json`. Historia usa el espacio `historia`, visión y misión usan `vision`, el equipo usa `team` y las áreas usan `workAreas`. Los programas viven bajo `programs`.

Al modificar un texto, conserva el significado entre idiomas y revisa la página completa. Las claves de hero también alimentan los metadatos de páginas internas. Las afirmaciones institucionales y fechas deben confirmarse con la dirección antes de publicarse.

## Calendario de inicio

La fuente visible es `src/lib/activity-calendar.ts`. Cada entrada contiene `start` y `end` en formato `YYYY-MM-DD` y `title` con las claves `es` y `en`.

```ts
{
  start: '2027-04-10',
  end: '2027-04-11',
  title: { es: 'Actividad de ejemplo', en: 'Example activity' },
}
```

El ejemplo es ilustrativo y no debe incorporarse como actividad real sin confirmación. Para un solo día, usa la misma fecha de inicio y término. Los rangos incluyen ambos extremos.

`TimelineSection.tsx` compara la fecha de término con el día actual en `America/Santiago`. Una actividad en curso permanece entre las próximas hasta finalizar su último día. Las anteriores aparecen en el archivo desplegable, ordenadas desde las más recientes. El componente usa `connection()` para evaluar la fecha en cada solicitud.

Antes de publicar, revisa fechas imposibles, orden, traducciones y posibles duplicados. Elimina nombres de participantes y asignaciones internas. No copies tablas de documentos internos al sitio.

## Historia

Los hitos se leen desde `content/milestones/es/` y `content/milestones/en/`. Cada archivo MDX utiliza frontmatter validado por `src/lib/milestones.ts`. Los campos obligatorios son `title`, `date` y `location`. Se admiten `description` e `image` opcionales.

```mdx
---
title: "Título confirmado"
date: "2020-04-15"
location: "Lugar confirmado"
description: "Descripción breve"
---
```

El nombre del archivo funciona como identificador. La fecha del frontmatter determina el orden y el año mostrado. Mantén los pares de idioma correspondientes y usa fechas ISO entre comillas para evitar conversiones de YAML. La cronología actual muestra título, mes y descripción cuando existe.

## Programas y equipo

Las rutas de programas pasan los datos traducidos a `ProgramPage.tsx`. `duration`, `modality` y `audience` pueden quedar vacíos cuando no estén confirmados. Los campos vacíos se ocultan. El botón de consulta abre un correo al contacto institucional.

La página de equipo presenta roles colectivos. Su cantidad y fotografía se configuran en `src/app/[locale]/equipo/page.tsx`. Al recibir una foto autorizada, actualiza su ruta, `isTeamPhoto` y el texto alternativo traducido. Confirma las cifras antes de cambiarlas.

## Eventos y publicaciones MDX

`content/events/` y `src/lib/events.ts` contienen un lector de eventos con `title`, `date`, `location` y `description` obligatorios. El lector no controla el calendario visible de inicio.

`content/posts/` contiene publicaciones de trabajo. No hay una ruta pública de blog en la estructura actual. `npm run translate` ejecuta `scripts/translate-posts.ts`, que envía archivos completos a un servicio externo y omite archivos ingleses existentes. Revisa privacidad, disponibilidad del servicio, frontmatter y sintaxis MDX antes de usar sus resultados. Prefiere traducción revisada para contenido institucional.
