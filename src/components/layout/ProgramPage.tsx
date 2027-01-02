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
  ctaHref,
}: Props) {
  const details = [
    { label: labels.duration, value: duration },
    { label: labels.modality, value: modality },
    { label: labels.audience, value: audience },
  ].filter((detail) => detail.value.trim().length > 0);

  const contactHref = ctaHref ?? `mailto:contacto@centroshalom.cl?subject=${encodeURIComponent(heroTitle)}`;

  return (
    <>
      <PageHero title={heroTitle} description={heroDescription} image={image} />
      <div className="mx-auto max-w-4xl px-6 py-16">
        {details.length > 0 && (
          <dl className="mb-12 grid gap-6 rounded-xl bg-gray-50 p-6 sm:grid-cols-3 sm:p-8">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-700">{item.label}</dt>
                <dd className="font-medium text-gray-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <section className="mx-auto mb-12 max-w-3xl space-y-6" aria-label={heroTitle}>
          {body.map((paragraph, i) => (
            <p key={i} className="text-lg leading-relaxed text-gray-700">{paragraph}</p>
          ))}
        </section>
        <div className="text-center">
          <a
            href={contactHref}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            {labels.cta}
          </a>
        </div>
      </div>
    </>
  );
}