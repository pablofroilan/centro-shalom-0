import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function Footer() {
  const t = await getTranslations('footer');
  const hero = await getTranslations('hero');
  const nav = await getTranslations('nav');

  // Como string, para que next-intl no le aplique separador de miles
  const year = String(new Date().getFullYear());

  const links = [
    { href: '/', label: nav('home') },
    { href: '/historia', label: nav('about_items.history') },
    { href: '/vision', label: nav('about_items.vision') },
    { href: '/areas-de-trabajo', label: nav('about_items.workAreas') },
    { href: '/equipo', label: nav('about_items.team') },
  ] as const;

  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold mb-2">{hero('title')}</h3>
          <p className="text-sm opacity-70">{t('description')}</p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">{t('navigation')}</h4>
          <ul className="space-y-1 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">{t('contact')}</h4>
          <p className="text-sm">
            <a
              href="mailto:contacto@centroshalom.cl"
              className="hover:underline"
            >
              contacto@centroshalom.cl
            </a>
          </p>
        </div>
      </div>

      <div className="text-center text-xs mt-8 opacity-50">
        {t('copyright', { year })}
      </div>
    </footer>
  );
}