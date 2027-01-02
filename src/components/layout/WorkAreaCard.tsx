type Props = { title: string; description: string; index: number };

const ACCENT_COLORS = [
  'bg-blue-600', 'bg-purple-600', 'bg-green-600',
  'bg-orange-600', 'bg-pink-600', 'bg-teal-600',
];

export default function WorkAreaCard({ title, description, index }: Props) {
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
      <div aria-hidden="true" className={`h-1.5 ${accent}`} />
      <div className="p-6">
        <h2 className="mb-2 text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </article>
  );
}