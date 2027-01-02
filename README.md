# Centro Shalom

Sitio institucional bilingüe del Centro Shalom. Presenta su historia, visión, misión, equipo, áreas de trabajo, programas y calendario de actividades. Integra publicaciones de Instagram y se despliega en Vercel.

## Inicio rápido

1. Instala Node.js compatible con Next.js 16 (20.9 o superior) y npm.
2. Clona el repositorio y entra en su directorio.
3. Ejecuta `npm ci` para instalar las versiones del archivo de bloqueo.
4. Ejecuta `npm run dev` y abre [la versión local](http://localhost:3000).
5. Prueba las rutas `/es` y `/en`. Sin credenciales de Instagram se utilizan datos de ejemplo.

```bash
npm ci
npm run dev
```

## Comprobaciones

```bash
npm run lint
npx tsc --noEmit
npm test
```

`npm test` ejecuta la compilación de Next.js. Actualmente no hay una suite de pruebas unitarias declarada en los scripts. El hook de Husky ejecuta `npm test` antes de cada commit cuando está instalado.

## Guía del proyecto

- [Arquitectura y rutas](docs/arquitectura.md)
- [Edición de contenido y calendario](docs/contenido.md)
- [Traducciones y accesibilidad](docs/idiomas.md)
- [Instagram, variables y despliegue](docs/operacion.md)
- [Verificación y entrega](docs/verificacion.md)
- [Traspaso y tareas pendientes](docs/traspaso.md)
- [Instrucciones para agentes de IA](AGENTS.md)

## Convenciones

El idioma principal es español. Las rutas conservan el mismo segmento en ambos idiomas y se diferencian por `/es` o `/en`. Toda modificación visible debe revisarse en ambos idiomas. Los secretos se configuran fuera del repositorio. Consulta la guía de operación antes de modificar la integración de Instagram o la configuración de Vercel.
