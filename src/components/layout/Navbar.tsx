import Link from "next/link";
import { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import LanguageSwitcher from "./language-switcher";

type Props = {
  locale: Locale;
};

export default function Navbar({ locale }: Props) {
  const dict = getDictionary(locale);

  return (
    <header className="w-full border-b border-gray-200">
      {/* Fila superior */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Izquierda: Logo + Nombre */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-gray-300 rounded-md flex items-center justify-center font-bold">
            CS
          </div>
          <span className="text-xl font-semibold tracking-tight">
            {dict.hero.title}
          </span>
        </div>

        {/* Derecha: Buscador */}
        <div>
          <input
            type="text"
            placeholder={dict.nav.search}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <LanguageSwitcher />
        </div>
      </div>

      {/* Fila inferior */}
      <nav className="px-6 py-3 bg-gray-50">
        <ul className="flex gap-8 text-sm font-medium">
          <li>
            <Link href={`/${locale}`} className="hover:text-blue-600 transition">
              {dict.nav.home}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/programas`} className="hover:text-blue-600 transition">
              {dict.nav.programs}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/equipo`}   className="hover:text-blue-600 transition">
              {dict.nav.team}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/quienes-somos`} className="hover:text-blue-600 transition">
              {dict.nav.about}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
