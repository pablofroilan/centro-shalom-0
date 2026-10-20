import PageHero from './PageHero';

type Labels = {
  duration: string;
  modality: string;
  audience: string;
  cta: string;
};

type Props = {
  heroTitle: string;
  heroDescription: string;
  image: string;
  duration: string;
  modality: string;
  audience: string;
  body: string[];
  labels: Labels;
  ctaHref?: string;
};

export default function ProgramPage({
  heroTitle,
  heroDescription,
  image,
  duration,
  modality,
  audience,
  body,
  labels,
  ctaHref = '/contacto',
}: Props) {
  const details = [
    { label: labels.duration, value: duration },
    { label: labels.modality, value: modality },
    { label: labels.audience, value: audience },
  ];

  return (
    <>
      <PageHero title={heroTitle} description={heroDescription} image={image} />

      <main className="px-6 py-20 max-w-4xl mx-auto">
        {/* ========================= */}
        {/* FICHA DE DETALLES */}
        {/* ========================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 bg-gray-50 rounded-xl p-6 sm:p-8">
          {details.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-1">
                {item.label}
              </p>
              <p className="text-gray-900 font-medium">{item.value}</p>
            </div>
          ))}
        </div>

        {/* ========================= */}
        {/* DESCRIPCIÓN */}
        {/* ========================= */}
        <div className="space-y-6 max-w-3xl mx-auto mb-16">
          {body.map((paragraph, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* ========================= */}
        {/* CTA */}
        {/* ========================= */}
        <div className="text-center">
          <a
            href={ctaHref}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors duration-200"
          >
            {labels.cta}
          </a>
        </div>
      </main>
    </>
  );
}