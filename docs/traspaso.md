# Traspaso del proyecto

## Estado de referencia

El sitio incluye portada, páginas institucionales, once fichas de programas, navegación y búsqueda bilingües, integración de Instagram y calendario de actividades. El código está preparado para desplegarse en Vercel. La existencia de código no confirma el estado de las credenciales ni de un despliegue concreto.

## Decisiones de contenido

- La portada concentra el video, Instagram, estadísticas y fechas importantes.
- La misión se mantiene en la página de visión y misión.
- El calendario usa rangos inclusivos, separa actividades archivadas y próximas y evita nombres de participantes.
- El equipo se presenta colectivamente mediante roles. La fotografía grupal puede incorporarse al disponer de una imagen autorizada.
- Los segmentos de las rutas se mantienen en español para ambos idiomas.
- Las fichas de programas incluyen textos editoriales propuestos. Los datos sin confirmar permanecen vacíos.

## Pendientes para la entrega institucional

- Sustituir el video de portada cuando se reciba el archivo definitivo y se cuente con autorización de uso.
- Incorporar la fotografía grupal si la institución decide utilizarla.
- Validar textos, cifras y detalles de cada programa con responsables institucionales. Revisar especialmente la cifra de integrantes, ya que las estadísticas de portada y la página de equipo usan valores distintos.
- Confirmar el calendario del próximo período y actualizar los registros cuando corresponda.
- Configurar el dominio definitivo y verificar DNS, HTTPS, metadatos y sitemap en Vercel.
- Confirmar acceso a las cuentas de Vercel, GitHub, Meta y Redis mediante el procedimiento seguro de la institución.
- Realizar una revisión final de accesibilidad, traducciones, funcionamiento móvil y enlaces en producción.

## Aspectos técnicos por evaluar

- Incorporar pruebas automatizadas específicas para fechas, traducciones y búsqueda. Hoy el script `test` ejecuta la compilación.
- Revisar el comportamiento de los datos de ejemplo de Instagram cuando la API falla.
- Evaluar el uso futuro de los módulos MDX de eventos y publicaciones antes de ampliar su alcance.
- Revisar periódicamente dependencias, renovación del token y registros de errores.

## Entrega de cambios

Usa una rama y una solicitud de cambios revisable. Registra los comandos ejecutados y cualquier limitación. La integración y el despliegue requieren la autorización y el proceso de la institución.
