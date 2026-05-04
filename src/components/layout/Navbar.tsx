'use client';

import { useEffect, useState } from 'react';
import NavItem from './NavItem';
import { NavItemType } from '@/types/navigation';
import MobileMenu from './MobileMenu';
import LanguageSwitcher from './language-switcher';
import { getDictionary } from '@/lib/getDictionary';
import { Locale } from '@/lib/i18n';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
  locale: Locale;
};

export default function Navbar({ locale }: Props) {
  // Estado para abrir/cerrar menú móvil
  const [mobileOpen, setMobileOpen] = useState(false);
  // Estado para detectar si se hizo scroll
  const [scrolled, setScrolled] = useState(false);

  const dict = getDictionary(locale);

  // Detectar scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Verificar estado inicial (por si la página carga ya scrolleada)
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Definición de navegación
  const navItems: NavItemType[] = [
    { label: dict.nav.home, href: '/' },
    {
      label: dict.nav.about,
      children: [
        { label: 'Historia', href: '/historia' },
        { label: 'Visión', href: '/vision' },
        { label: 'Areas de Trabajo', href: '/areas-de-trabajo' },
        { label: 'Equipo', href: '/equipo' },
        //maybe{ label: 'Testimonios', href: '/testimonios' },
      ],
    },
    {
      label: dict.nav.programs,
      children: [
        { label: 'Curso de Líderes', href: '/curso-de-lideres' },
        {
          label: 'Curso de Transformación de Conflictos',
          href: '/transformacion-de-conflictos',
        },
        { label: 'Curso de Sanidad de Traumas', href: '/sanidad-de-traumas' },
        { label: 'Curso de Mediacción', href: '/mediaccion' },
        { label: 'Campamento Conpaz', href: '/conpaz' },
        { label: 'Campamento Juvenil', href: '/campamento-juvenil' },
        {
          label: 'Retiro de Hijos de Pastores',
          href: '/retiro-hijos-de-pastores',
        },
        { label: 'Retiro de Matrimonios', href: '/retiro-de-matrimonios' },
        { label: 'Retiro de Varones', href: '/retiro-de-varones' },
        { label: 'Chales de Oración', href: '/chales-de-oracion' },
        { label: 'Creacción', href: '/creaccion' },
      ],
    },
  ];

  // Clases dinámicas según estado de scroll
  // - Arriba (transparente): fondo transparente, texto blanco, sin sombra
  // - Scrolled (sólido): fondo blanco, texto oscuro, sombra
  const navClasses = scrolled
    ? 'bg-white text-gray-900 shadow-md border-b border-gray-200'
    : 'bg-transparent text-white border-b border-transparent';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-colors duration-300 ease-out ${navClasses}`}
    >
      {/* ========================= */}
      {/* FILA SUPERIOR (TOPBAR) */}
      {/* ========================= */}
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo + nombre */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-3 group"
          aria-label="Ir al inicio"
        >
          {/* Contenedor relativo: ambos logos se superponen y hacen cross-fade */}
          <div className="relative left-5.5 w-15 h-15 shrink-0">
            {/* Logo blanco (visible cuando navbar es transparente) */}
            <Image
              src="/logo/Logo-01-no-lema.png"
              alt="Centro Shalom"
              fill
              priority
              sizes="60px"
              className={`object-contain transition-opacity duration-300 ease-out ${
                scrolled ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {/* Logo a color (visible cuando navbar es sólido) */}
            <Image
              src="/logo/Logo-no-lema.png"
              alt=""
              fill
              priority
              sizes="60px"
              aria-hidden="true"
              className={`object-contain transition-opacity duration-300 ease-out ${
                scrolled ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </Link>

        {/* Desktop: buscador + idioma */}
        <div className="hidden md:flex items-center gap-4">
          {/* Input de búsqueda (no funcional aún) */}
          <input
            type="text"
            placeholder={dict.nav.search}
            className={`px-3 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 ease-out ${
              scrolled
                ? 'border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500'
                : 'border border-white/40 bg-white/10 text-white placeholder:text-white/70 backdrop-blur-sm'
            }`}
          />

          {/* Selector de idioma */}
          <LanguageSwitcher />
        </div>

        {/* Botón hamburguesa (solo mobile) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* ========================= */}
      {/* FILA INFERIOR (MENÚ) */}
      {/* ========================= */}
      <div
        className={`hidden md:flex gap-8 text-sm font-medium items-center px-6 py-3 transition-colors duration-300 ease-out ${
          scrolled ? 'bg-gray-50' : 'bg-transparent'
        }`}
      >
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
