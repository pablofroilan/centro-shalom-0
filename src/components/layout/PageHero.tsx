import Image from 'next/image';

type Props = {
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
  imageClassName?: string;
};

export default function PageHero({
  title,
  description,
  image,
  imageAlt = '',
  imageClassName = 'object-cover',
}: Props) {
  return (
    <section className="relative isolate h-[60vh] min-h-[400px] overflow-hidden bg-neutral-900">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="100vw"
        priority
        className={`${imageClassName} -z-10`}
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">{title}</h1>
        {description && <p className="max-w-2xl text-lg text-gray-200 md:text-xl">{description}</p>}
      </div>
    </section>
  );
}