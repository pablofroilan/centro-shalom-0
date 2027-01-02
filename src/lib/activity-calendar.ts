import type { Locale } from '@/i18n/routing';

// Fechas del calendario institucional 2026–2027. Los rangos son inclusivos.
// Actualizar esta lista al incorporar un nuevo calendario.
export const activities: { start: string; end: string; title: Record<Locale, string> }[] = [
  {
    "start": "2026-09-04",
    "end": "2026-09-06",
    "title": {
      "es": "Mantención del campamento",
      "en": "Camp maintenance"
    }
  },
  {
    "start": "2026-09-21",
    "end": "2026-09-21",
    "title": {
      "es": "Reunión de facilitadores",
      "en": "Facilitators’ meeting"
    }
  },
  {
    "start": "2026-09-25",
    "end": "2026-09-27",
    "title": {
      "es": "Mantención del campamento",
      "en": "Camp maintenance"
    }
  },
  {
    "start": "2026-10-03",
    "end": "2026-10-04",
    "title": {
      "es": "Creacción 5°",
      "en": "Creacción 5"
    }
  },
  {
    "start": "2026-10-10",
    "end": "2026-10-11",
    "title": {
      "es": "Creacción 6°",
      "en": "Creacción 6"
    }
  },
  {
    "start": "2026-10-19",
    "end": "2026-10-19",
    "title": {
      "es": "Reunión de facilitadores",
      "en": "Facilitators’ meeting"
    }
  },
  {
    "start": "2026-10-24",
    "end": "2026-10-25",
    "title": {
      "es": "Retiro de jóvenes Isla de Maipo",
      "en": "Youth retreat, Isla de Maipo"
    }
  },
  {
    "start": "2026-11-07",
    "end": "2026-11-08",
    "title": {
      "es": "Retiro de matrimonios",
      "en": "Marriage retreat"
    }
  },
  {
    "start": "2026-11-14",
    "end": "2026-11-15",
    "title": {
      "es": "Retiro DCN Nacional",
      "en": "National DCN retreat"
    }
  },
  {
    "start": "2026-11-28",
    "end": "2026-11-29",
    "title": {
      "es": "Retiro de adolescentes Tomé",
      "en": "Teen retreat, Tomé"
    }
  },
  {
    "start": "2026-11-30",
    "end": "2026-11-30",
    "title": {
      "es": "Reunión de facilitadores",
      "en": "Facilitators’ meeting"
    }
  },
  {
    "start": "2026-12-05",
    "end": "2026-12-06",
    "title": {
      "es": "Retiro de varones",
      "en": "Men’s retreat"
    }
  },
  {
    "start": "2026-12-12",
    "end": "2026-12-13",
    "title": {
      "es": "Reunión de facilitadores en el Centro Shalom",
      "en": "Facilitators’ meeting at Centro Shalom"
    }
  },
  {
    "start": "2026-12-01",
    "end": "2026-12-31",
    "title": {
      "es": "Mantención del campamento durante el mes",
      "en": "Camp maintenance throughout the month"
    }
  },
  {
    "start": "2027-01-14",
    "end": "2027-01-17",
    "title": {
      "es": "Curso de Líderes",
      "en": "Leaders Course"
    }
  },
  {
    "start": "2027-01-21",
    "end": "2027-01-24",
    "title": {
      "es": "Sanidad de Trauma Nivel 1",
      "en": "Trauma Healing Level 1"
    }
  },
  {
    "start": "2027-02-03",
    "end": "2027-02-05",
    "title": {
      "es": "Campamento Hijos de Pastores Menores",
      "en": "Camp for Younger Pastors’ Children"
    }
  },
  {
    "start": "2027-02-12",
    "end": "2027-02-14",
    "title": {
      "es": "Campamento Juvenil",
      "en": "Youth Camp"
    }
  },
  {
    "start": "2027-03-06",
    "end": "2027-03-07",
    "title": {
      "es": "Retiro Dorcas San Javier",
      "en": "Dorcas Retreat, San Javier"
    }
  },
  {
    "start": "2027-03-19",
    "end": "2027-03-21",
    "title": {
      "es": "Encuentro del Equipo Pedagógico",
      "en": "Teaching Team Gathering"
    }
  }
];

export function todayInChile(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function formatActivityDate(start: string, end: string, locale: Locale): string {
  const formatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
  const first = formatter.format(new Date(`${start}T12:00:00Z`));
  if (start === end) return first;
  const last = formatter.format(new Date(`${end}T12:00:00Z`));
  return `${first} – ${last}`;
}
