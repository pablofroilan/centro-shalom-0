import Image from 'next/image';

type Props = {
  title: string;
  description?: string;
  image: string;
};

export default function PageHero({ title, description, image }: Props) {
  return (
    <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
        {description && (
          <p className="max-w-2xl text-lg md:text-xl text-gray-200">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}