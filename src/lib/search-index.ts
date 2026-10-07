export type SearchKey =
  | 'home'
  | 'history'
  | 'vision'
  | 'workAreas'
  | 'team'
  | 'leadersCourse'
  | 'conflictTransformation'
  | 'traumaHealing'
  | 'mediation'
  | 'conpazCamp'
  | 'youthCamp'
  | 'pastorsKidsRetreat'
  | 'marriageRetreat'
  | 'menRetreat'
  | 'prayerShawls'
  | 'creaccion';

type Route = { key: SearchKey; href: string };

// Rutas indexadas. Mismo path en ambos idiomas (decisión tomada
// al migrar el Navbar). El día que haya contenido real en cada
// página, este es el archivo a extender con secciones/headings.
export const searchableRoutes: Route[] = [
  { key: 'home', href: '/' },
  { key: 'history', href: '/historia' },
  { key: 'vision', href: '/vision' },
  { key: 'workAreas', href: '/areas-de-trabajo' },
  { key: 'team', href: '/equipo' },
  { key: 'leadersCourse', href: '/curso-de-lideres' },
  { key: 'conflictTransformation', href: '/transformacion-de-conflictos' },
  { key: 'traumaHealing', href: '/sanidad-de-traumas' },
  { key: 'mediation', href: '/mediaccion' },
  { key: 'conpazCamp', href: '/conpaz' },
  { key: 'youthCamp', href: '/campamento-juvenil' },
  { key: 'pastorsKidsRetreat', href: '/retiro-hijos-de-pastores' },
  { key: 'marriageRetreat', href: '/retiro-de-matrimonios' },
  { key: 'menRetreat', href: '/retiro-de-varones' },
  { key: 'prayerShawls', href: '/chales-de-oracion' },
  { key: 'creaccion', href: '/creaccion' },
];

export type SearchItem = Route & {
  title: string;
  description: string;
};

type Translator = (
  key: string,
  values?: Record<string, string | number | Date>,
) => string;

/**
 * Arma el índice localizado combinando las rutas estáticas con las
 * traducciones del namespace 'search'. Funciona tanto con el `t` de
 * useTranslations (cliente) como con el de getTranslations (servidor):
 * ambos tienen la misma firma de llamada para un namespace dado.
 */
export function buildSearchItems(t: Translator): SearchItem[] {
  return searchableRoutes.map((route) => ({
    ...route,
    title: t(`items.${route.key}.title`),
    description: t(`items.${route.key}.description`),
  }));
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtra por coincidencia en título o descripción.
 * Ignora mayúsculas y tildes (para que "mision" encuentre "Misión").
 */
export function filterSearchItems(
  items: SearchItem[],
  query: string,
): SearchItem[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return items.filter(
    (item) =>
      normalize(item.title).includes(normalizedQuery) ||
      normalize(item.description).includes(normalizedQuery),
  );
}