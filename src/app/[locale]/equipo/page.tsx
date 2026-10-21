import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHero from '@/components/layout/PageHero';
import TeamMemberCard from '@/components/layout/TeamMemberCard';
import { createMetadataFromNamespace } from '@/lib/seo';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createMetadataFromNamespace({
    locale,
    path: '/equipo',
    namespace: 'team',
  });
}

type Props = {
  params: Promise<{ locale: string }>;
};

type TeamMember = {
  name: string;
  role: string;
};

export default async function EquipoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('team');
  const members = t.raw('members') as TeamMember[];

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        description={t('heroDescription')}
        image="/images/bienvenida.png"
      />

      <div className="px-6 py-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {members.map((member, i) => (
            <TeamMemberCard key={i} name={member.name} role={member.role} />
          ))}
        </div>
      </div>
    </>
  );
}