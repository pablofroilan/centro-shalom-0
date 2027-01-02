# Idiomas y accesibilidad

## Internacionalización

La configuración de `src/i18n/routing.ts` declara español e inglés, español predeterminado y prefijo obligatorio. Las rutas internas comparten segmentos en español. El middleware gestiona las solicitudes localizadas y el layout valida el idioma.

- En componentes de servidor, usa `getTranslations` de `next-intl/server` y establece el idioma con `setRequestLocale` en las páginas.
- En componentes de cliente, usa `useTranslations` y el proveedor del layout.
- Para enlaces localizados, utiliza `Link` de `@/i18n/navigation` cuando sea adecuado.
- Los metadatos se construyen con `src/lib/seo.ts`. Revisa título, descripción y alternates en ambos idiomas.
- El selector de idioma conserva la consulta y el fragmento de la URL.

## Añadir una cadena

1. Localiza el espacio correspondiente en ambos archivos de `messages/`.
2. Añade la misma clave y estructura en los dos idiomas.
3. Usa parámetros de next-intl para valores variables y plurales. Mantén sus nombres iguales en ambos diccionarios.
4. Revisa la vista en cada idioma, especialmente los textos largos y el diseño móvil.

Ejemplo de uso en un componente de servidor

```tsx
const t = await getTranslations('timeline');
return <h2>{t('title')}</h2>;
```

Las listas obtenidas mediante `t.raw` requieren estructuras equivalentes en ambos idiomas. Comprueba sus tipos en el componente. Los títulos de actividades del calendario se traducen directamente en sus registros.

## Revisión accesible

- Mantén un título principal por página y una jerarquía coherente de encabezados.
- Describe imágenes informativas con texto alternativo localizado. Las imágenes decorativas pueden usar `alt=""`.
- Comprueba navegación con teclado, foco visible, nombres accesibles de controles y apertura de menús.
- Revisa contraste, zoom y ancho móvil. Verifica que las etiquetas traducidas no se corten.
- Respeta las preferencias de movimiento reducido al añadir animaciones.
- Prueba búsquedas con y sin tildes y cambios de idioma desde una URL con consulta.
