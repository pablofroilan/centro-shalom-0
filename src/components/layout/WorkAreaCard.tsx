type Props = {
  title: string;
  description: string;
};

const ACCENT_COLORS = [
  'bg-blue-600',
  'bg-purple-600',
  'bg-green-600',
  'bg-orange-600',
  'bg-pink-600',
  'bg-teal-600',
];

function getAccentForTitle(title: string): string {
  const sum = title
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return ACCENT_COLORS[sum % ACCENT_COLORS.length];
}

export default function WorkAreaCard({ title, description }: Props) {
  return (
    <div className="rounded-xl bg-white shadow-sm ring-1 ring-black/5 hover:shadow-md transition-shadow duration-300 overflow-hidden">
      <div className={`h-1.5 ${getAccentForTitle(title)}`} />
      <div className="p-6">
        <h3 className="font-semibold text-lg text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}