export default function InstagramFeed() {
  return (
    <section className="py-20 px-6">
      {/* ========================= */}
      {/* TÍTULO */}
      {/* ========================= */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">Síguenos en Instagram</h2>

        <p className="text-gray-600 mt-2">
          Mantente al día con nuestras actividades
        </p>
      </div>

      {/* ========================= */}
      {/* CONTENEDOR RESPONSIVE */}
      {/* ========================= */}
      <div className="max-w-5xl mx-auto">
        {/* 
          - Copiar src que da SnapWidget
          - Este iframe carga el feed automáticamente SE ACTUALIZA CADA 30 MINUTOS
        */}
        <div className="w-full overflow-hidden rounded-lg shadow-md">
          <iframe
            title="Instagram Feed"
            src="https://snapwidget.com/embed/1120443"
            className="w-full h-[540px] border-0"
            allowTransparency={true}
            scrolling="no"
          />
        </div>
      </div>

      {/* ========================= */}
      {/* BOTÓN EXTERNO */}
      {/* ========================= */}
      <div className="text-center mt-8">
        <a
          href="https://instagram.com/centro_shalom_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Ver en Instagram
        </a>
      </div>
    </section>
  );
}
