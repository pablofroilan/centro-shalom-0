'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { buildSearchItems, filterSearchItems } from '@/lib/search-index';

type Props = {
  // Reutiliza el mismo estado de scroll del Navbar para que el
  // input luzca igual que antes (transparente arriba, sólido al scrollear)
  scrolled: boolean;
};

const MAX_DROPDOWN_RESULTS = 5;

export default function SearchBar({ scrolled }: Props) {
  const t = useTranslations('search');
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Índice localizado, se recalcula si cambia el idioma activo
  const items = useMemo(() => buildSearchItems(t), [t]);

  const allMatches = useMemo(
    () => filterSearchItems(items, query),
    [items, query],
  );
  const visibleResults = allMatches.slice(0, MAX_DROPDOWN_RESULTS);

  // Cierra el dropdown al hacer click afuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function goToResultsPage() {
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsOpen(false);
    router.push(`/buscar?q=${encodeURIComponent(trimmed)}`);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') goToResultsPage();
    if (e.key === 'Escape') setIsOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => query && setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={t('placeholder')}
        className={`px-3 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 ease-out ${
          scrolled
            ? 'border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500'
            : 'border border-white/40 bg-white/10 text-white placeholder:text-white/70 backdrop-blur-sm'
        }`}
      />

      {isOpen && query.trim() && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-white text-gray-900 rounded-lg shadow-lg ring-1 ring-black/5 overflow-hidden z-50">
          {visibleResults.length > 0 ? (
            <>
              <ul className="py-1 max-h-80 overflow-y-auto">
                {visibleResults.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2.5 hover:bg-blue-50 transition-colors duration-150"
                    >
                      <p className="text-sm font-medium text-gray-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>

              {allMatches.length > MAX_DROPDOWN_RESULTS && (
                <button
                  onClick={goToResultsPage}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 border-t border-gray-100 transition-colors duration-150"
                >
                  {t('viewAllResults', { count: allMatches.length })}
                </button>
              )}
            </>
          ) : (
            <p className="px-4 py-3 text-sm text-gray-500">{t('noResults')}</p>
          )}
        </div>
      )}
    </div>
  );
}