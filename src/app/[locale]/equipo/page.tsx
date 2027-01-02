import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import TeamMemberCard from '@/components/layout/TeamMemberCard';
import { createMetadataFromNamespace } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type TeamMember = { name: string; role: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({ locale, path: '/equipo', namespace: 'team' });
}

export default async function EquipoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('team');
  const members = t.raw('members') as TeamMember[];

  return (
    <>
      <PageHero title={t('heroTitle')} description={t('heroDescription')} image="/images/bienvenida.png" />
      <section className="mx-auto max-w-5xl px-6 py-16">
        {members.length ? (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {members.map((member) => (
              <TeamMemberCard key={member.name} name={member.name} role={member.role} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-gray-50 p-6 text-gray-700">{t('empty')}</p>
        )}
      </section>
    </>
  );
}