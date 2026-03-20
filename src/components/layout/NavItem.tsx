'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { NavItemType } from '@/types/navigation';

type Props = {
  item: NavItemType;
  locale: string;
};

// Construye href con locale
function withLocale(href: string, locale: string) {
  return `/${locale}${href}`;
}

export default function NavItem({ item, locale }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
    <div ref={ref} className="relative">
      {/* ========================= */}
      {/* ITEM PRINCIPAL */}
      {/* ========================= */}

      {item.href ? (
        <Link
          href={withLocale(item.href, locale)}
          className="px-2 py-1 hover:text-blue-600"
        >
          {item.label}
        </Link>
      ) : (
        // Caso 2: dropdown trigger
        <div
          className="cursor-pointer px-2 py-1 hover:text-blue-600"
          onClick={() => hasChildren && setOpen(!open)}
        >
          {item.label}
        </div>
      )}

      {/* ========================= */}
      {/* DROPDOWN */}
      {/* ========================= */}

      {hasChildren && open && (
        <div className="absolute top-full left-0 mt-3.25 w-36 bg-gray-50 shadow-lg border-0 rounded-b-lg z-50">
          {item.children!.map((child) => (
            <Link
              key={child.href}
              href={withLocale(child.href, locale)}
              className="block px-4 py-2 text-sm hover:bg-gray-100"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
