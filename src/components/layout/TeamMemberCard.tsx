type Props = {
  name: string;
  role: string;
};

// Paleta de colores para los avatares, elegida determinísticamente
// por el nombre, así cada persona tiene un color consistente
// en vez de que cambie en cada render.
const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-teal-100 text-teal-700',
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function getColorForName(name: string): string {
  // Suma simple de códigos de caracter para elegir un color
  // de forma estable (mismo nombre → mismo color siempre)
  const sum = name
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

export default function TeamMemberCard({ name, role }: Props) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-sm ring-1 ring-black/5 hover:shadow-md transition-shadow duration-300">
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center text-xl font-semibold mb-4 ${getColorForName(name)}`}
      >
        {getInitials(name)}
      </div>
      <p className="font-semibold text-gray-900">{name}</p>
      <p className="text-sm text-gray-500 mt-1">{role}</p>
    </div>
  );
}