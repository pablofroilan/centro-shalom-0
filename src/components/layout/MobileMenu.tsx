'use client';

import Link from 'next/link';
import { NavItemType } from '@/types/navigation';
import { useLocale } from 'next-intl';

type Props = {
  items: NavItemType[];
  onClose: () => void;
};

// Construye href con locale
function withLocale(href: string, locale: string) {
  return `/${locale}${href}`;
}

export default function MobileMenu({ items, onClose }: Props) {

  const locale = useLocale(); // Hook para obtener el locale actual
  
  return (
    <div className="md:hidden bg-white border-t px-6 py-4">
      {items.map((item, i) => (
        <div key={i} className="mb-4">
          {/* ========================= */}
          {/* ITEM CON CHILDREN */}
          {/* ========================= */}
          {item.children ? (
            <div>
              <p className="font-semibold">{item.label}</p>

              <div className="ml-4 mt-2 space-y-1">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={withLocale(child.href, locale)}
                    onClick={onClose}
                    className="block text-sm"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            // =========================
            // ITEM NORMAL
            // =========================
            <Link
              href={withLocale(item.href!, locale)}
              onClick={onClose}
              className="block"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
