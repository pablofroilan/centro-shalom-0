import { getAllEvents } from "@/lib/events";
import { Locale } from "@/i18n/routing";

type Props = {
    locale: Locale
}

export default async function FeaturedEvents({ locale }: Props) {
  const events = await getAllEvents(locale);

  const upcoming = events
    .filter(e => new Date(e.date) > new Date())
    .slice(0, 3);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      <h2 className="text-3xl font-bold mb-8">
        Próximos Eventos
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {upcoming.map(event => (
          <div
            key={event.slug}
            className="border rounded-lg overflow-hidden"
          >
            <img src={event.image} />

            <div className="p-4">

              <p className="text-xs text-gray-500">
                {event.date}
              </p>

              <h3 className="font-semibold">
                {event.title}
              </h3>

              <p className="text-sm">
                {event.description}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}