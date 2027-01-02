import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import { createMetadataFromNamespace } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type TeamRole = { title: string; description: string };

const TEAM_SIZE = 34;
// Al recibir la foto grupal, indicar su ruta y cambiar isTeamPhoto a true.
const teamHero = { image: '/images/bienvenida.png', isTeamPhoto: false };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({ locale, path: '/equipo', namespace: 'team' });
}

export default async function EquipoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('team');
  const roles = t.raw('roles') as TeamRole[];

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        description={t('heroDescription')}
        image={teamHero.image}
        imageAlt={teamHero.isTeamPhoto ? t('photoAlt') : ''}
        imageClassName={teamHero.isTeamPhoto ? 'object-contain md:object-cover' : 'object-cover'}
      />
      <div className="mx-auto max-w-4xl space-y-12 px-6 py-16">
        <section>
          <p className="mb-3 font-semibold text-blue-700">{t('memberCount', { count: TEAM_SIZE })}</p>
          <h2 className="mb-4 text-3xl font-bold">{t('introTitle')}</h2>
          <p className="text-lg leading-relaxed text-gray-700">{t('intro')}</p>
        </section>
        <section>
          <h2 className="mb-6 text-3xl font-bold">{t('rolesTitle')}</h2>
          <dl className="grid gap-6 sm:grid-cols-2">
            {roles.map((role) => (
              <div key={role.title} className="border-l-2 border-blue-200 pl-5">
                <dt className="mb-2 text-xl font-semibold text-gray-900">{role.title}</dt>
                <dd className="leading-relaxed text-gray-700">{role.description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}