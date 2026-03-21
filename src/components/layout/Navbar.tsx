'use client';

import { useState } from 'react';
import NavItem from './NavItem';
import { NavItemType } from '@/types/navigation';
import MobileMenu from './MobileMenu';
import LanguageSwitcher from './language-switcher';
import { getDictionary } from '@/lib/getDictionary';
import { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
};

export default function Navbar({ locale }: Props) {
  // Estado para abrir/cerrar menú móvil
  const [mobileOpen, setMobileOpen] = useState(false);

  const dict = getDictionary(locale);

  // Definición de navegación
  const navItems: NavItemType[] = [
    { label: dict.nav.home, href: '/' },
    {
      label: dict.nav.about,
      children: [
        { label: 'Historia', href: '/historia' },
        { label: 'Visión', href: '/vision' },
      ],
    },
    {
      label: dict.nav.programs,
      children: [
        { label: 'Jóvenes', href: '/jovenes' },
        { label: 'Niños', href: '/ninos' },
      ],
    },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-md">
      {/* ========================= */}
      {/* FILA SUPERIOR (TOPBAR) */}
      {/* ========================= */}
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo + nombre */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-300 rounded-md" />
          <span className="font-bold text-lg">{dict.hero.title}</span>
        </div>

        {/* Desktop: buscador + idioma */}
        <div className="hidden md:flex items-center gap-4">
          {/* Input de búsqueda (no funcional aún) */}
          <input
            type="text"
            placeholder={dict.nav.search}
            className="border border-gray-300 px-3 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Selector de idioma */}
          <LanguageSwitcher />
        </div>

        {/* Botón hamburguesa (solo mobile) */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </button>
      </div>

      {/* ========================= */}
      {/* FILA INFERIOR (MENÚ) */}
      {/* ========================= */}
      <div className="bg-gray-50 hidden md:flex gap-8 text-sm font-medium items-center px-6 py-3 border-t-0">
        {navItems.map((item, i) => (
          <NavItem key={i} item={item} locale={locale} />
        ))}
      </div>

      {/* ========================= */}
      {/* MENÚ MOBILE */}
      {/* ========================= */}
      {mobileOpen && (
        <MobileMenu
          items={navItems}
          locale={locale}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </nav>
  );
}
