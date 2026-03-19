type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: '25+', label: 'Años de servicio' },
  { value: '35+', label: 'Miembros activos' },
  { value: '50+', label: 'Eventos realizados' },
  { value: '10+', label: 'Comunidades impactadas' },
];

export default function Stats() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-bold text-blue-600">{stat.value}</p>

              <p className="text-sm text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
