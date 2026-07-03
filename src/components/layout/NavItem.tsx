'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { NavItemType } from '@/types/navigation';
import { useLocale } from 'next-intl';

type Props = {
  item: NavItemType;
};

// Construye href con locale
function withLocale(href: string, locale: string) {
  return `/${locale}${href}`;
}

export default function NavItem({ item }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const locale = useLocale(); // Hook para obtener el locale actual

  // Cierra dropdown al hacer click fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const hasChildren = !!item.children?.length;

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => hasChildren && setOpen(true)}
      onMouseLeave={() => hasChildren && setOpen(false)}
    >
      {/* ========================= */}
      {/* ITEM PRINCIPAL */}
      {/* ========================= */}

      {item.href ? (
        <Link
          href={withLocale(item.href, locale)}
          className="inline-flex items-center px-3 py-2 rounded-md transition-colors duration-200 hover:text-blue-600"
        >
          {item.label}
        </Link>
      ) : (
        // Caso 2: dropdown trigger
        <button
          type="button"
          className="inline-flex items-center gap-1 cursor-pointer px-3 py-2 rounded-md transition-colors duration-200 hover:text-blue-600"
          onClick={() => hasChildren && setOpen(!open)}
          aria-expanded={open}
          aria-haspopup={hasChildren}
        >
          <span>{item.label}</span>
          {hasChildren && (
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                open ? 'rotate-180' : ''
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
          )}
        </button>
      )}

      {/* ========================= */}
      {/* DROPDOWN */}
      {/* ========================= */}

      {hasChildren && (
        <div
          className={`absolute top-full left-0 pt-2 min-w-[12rem] z-50 transition-all duration-200 ease-out ${
            open
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
        >
          <div className="bg-white text-gray-700 rounded-lg shadow-lg ring-1 ring-black/5 overflow-hidden py-1">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={withLocale(child.href, locale)}
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
