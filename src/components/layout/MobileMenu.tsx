'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { NavItemType } from '@/types/navigation';
import LanguageSwitcher from './language-switcher';

type Props = {
  items: NavItemType[];
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ items, open, onClose }: Props) {
  const t = useTranslations('search');
  const router = useRouter();

  // Índice del submenú expandido (null = todos cerrados)
  const [expanded, setExpanded] = useState<number | null>(null);
  const [query, setQuery] = useState('');

  // Bloquea el scroll de la página mientras el panel está abierto
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Cierra con la tecla Escape
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onClose();
    router.push(`/buscar?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      className={`md:hidden fixed inset-0 z-10 bg-white text-gray-900 pt-24 px-6 pb-8 overflow-y-auto transition-all duration-300 ease-out ${
        open
          ? 'opacity-100 translate-y-0 visible'
          : 'opacity-0 -translate-y-2 invisible pointer-events-none'
      }`}
    >
      {/* ========================= */}
      {/* BUSCADOR */}
      {/* ========================= */}
      <form onSubmit={handleSearch} role="search" className="mb-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('placeholder')}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>

      {/* ========================= */}
      {/* ITEMS DE NAVEGACIÓN */}
      {/* ========================= */}
      <ul className="divide-y divide-gray-100">
        {items.map((item, i) => (
          <li key={i}>
            {item.children ? (
              <>
                <button
                  type="button"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  aria-expanded={expanded === i}
                  className="flex w-full items-center justify-between py-4 text-lg font-semibold"
                >
                  {item.label}
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                      expanded === i ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Acordeón: anima la altura con grid-rows (0fr → 1fr) */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    expanded === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  {/* inert evita que los links ocultos se puedan tabular */}
                  <div className="overflow-hidden" inert={expanded !== i}>
                    <ul className="pb-3 space-y-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="block py-2.5 pl-4 text-base text-gray-600 hover:text-blue-600 transition-colors duration-150"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <Link
                href={item.href!}
                onClick={onClose}
                className="block py-4 text-lg font-semibold"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      {/* ========================= */}
      {/* SELECTOR DE IDIOMA */}
      {/* ========================= */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <LanguageSwitcher />
      </div>
    </div>
  );
}