'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import NavItem from './NavItem';
import MobileMenu from './MobileMenu';
import LanguageSwitcher from './language-switcher';
import SearchBar from './search-bar';
import { NavItemType } from '@/types/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = useTranslations('nav');

  // El navbar se ve "sólido" si hay scroll O si el menú mobile está abierto
  // (el panel es blanco, así que el navbar tiene que acompañarlo)
  const solid = scrolled || mobileOpen;

  const closeMenu = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Si se agranda la ventana a desktop con el menú abierto, lo cerramos
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const navItems: NavItemType[] = [
    { label: t('home'), href: '/' },
    {
      label: t('about'),
      children: [
        { label: t('about_items.history'), href: '/historia' },
        { label: t('about_items.vision'), href: '/vision' },
        { label: t('about_items.workAreas'), href: '/areas-de-trabajo' },
        { label: t('about_items.team'), href: '/equipo' },
      ],
    },
    {
      label: t('programs'),
      children: [
        { label: t('programs_items.leadersCourse'), href: '/curso-de-lideres' },
        {
          label: t('programs_items.conflictTransformation'),
          href: '/transformacion-de-conflictos',
        },
        { label: t('programs_items.traumaHealing'), href: '/sanidad-de-traumas' },
        { label: t('programs_items.mediation'), href: '/mediaccion' },
        { label: t('programs_items.conpazCamp'), href: '/conpaz' },
        { label: t('programs_items.youthCamp'), href: '/campamento-juvenil' },
        {
          label: t('programs_items.pastorsKidsRetreat'),
          href: '/retiro-hijos-de-pastores',
        },
        {
          label: t('programs_items.marriageRetreat'),
          href: '/retiro-de-matrimonios',
        },
        { label: t('programs_items.menRetreat'), href: '/retiro-de-varones' },
        { label: t('programs_items.prayerShawls'), href: '/chales-de-oracion' },
        { label: t('programs_items.creaccion'), href: '/creaccion' },
      ],
    },
  ];

  const navClasses = solid
    ? 'bg-white text-gray-900 shadow-md border-b border-gray-200'
    : 'bg-transparent text-white border-b border-transparent';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-colors duration-300 ease-out ${navClasses}`}
    >
      {/* FILA SUPERIOR: z-20 para quedar por encima del panel mobile (z-10) */}
      <div className="relative z-20 flex items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label={t('ariaGoHome')}
          onClick={closeMenu}
        >
          <div className="relative left-5.5 w-15 h-15 shrink-0">
            {/* Logo blanco (navbar transparente) */}
            <Image
              src="/logo/Logo-01-no-lema.png"
              alt="Centro Shalom"
              fill
              priority
              sizes="60px"
              className={`object-contain transition-opacity duration-300 ease-out ${
                solid ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {/* Logo a color (navbar sólido) */}
            <Image
              src="/logo/Logo-no-lema.png"
              alt=""
              fill
              priority
              sizes="60px"
              aria-hidden="true"
              className={`object-contain transition-opacity duration-300 ease-out ${
                solid ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </Link>

        {/* Desktop: buscador + idioma */}
        <div className="hidden md:flex items-center gap-4">
          <SearchBar scrolled={solid} />
          <LanguageSwitcher />
        </div>

        {/* Botón hamburguesa / X (solo mobile) */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={t('ariaToggleMenu')}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-7 h-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* FILA INFERIOR (solo desktop) */}
      <div
        className={`hidden md:flex gap-8 text-sm font-medium items-center px-6 py-3 transition-colors duration-300 ease-out ${
          solid ? 'bg-gray-50' : 'bg-transparent'
        }`}
      >
        {navItems.map((item, i) => (
          <NavItem key={i} item={item} />
        ))}
      </div>

      {/* MENÚ MOBILE: siempre montado, se muestra/oculta con clases */}
      <MobileMenu items={navItems} open={mobileOpen} onClose={closeMenu} />
    </nav>
  );
}