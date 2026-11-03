import { getTranslations } from 'next-intl/server';

// Las cifras no cambian con el idioma; solo se traducen las etiquetas
const stats = [
  { value: '25+', key: 'years' },
  { value: '35+', key: 'members' },
  { value: '50+', key: 'events' },
  { value: '10+', key: 'communities' },
] as const;

export default async function Stats() {
  const t = await getTranslations('stats');

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.key}>
              <p className="text-4xl font-bold text-blue-600">{stat.value}</p>
              <p className="text-sm text-gray-600 mt-2">{t(stat.key)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}