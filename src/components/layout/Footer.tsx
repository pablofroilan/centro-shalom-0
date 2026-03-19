export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Columna 1 */}
        <div>
          <h3 className="font-bold mb-2">Centro Shalom</h3>
          <p className="text-sm opacity-70">
            Comunidad cristiana enfocada en crecimiento espiritual.
          </p>
        </div>

        {/* Columna 2 */}
        <div>
          <h4 className="font-semibold mb-2">Navegación</h4>
          <ul className="space-y-1 text-sm">
            <li>Inicio</li>
            <li>Blog</li>
            <li>Eventos</li>
          </ul>
        </div>

        {/* Columna 3 */}
        <div>
          <h4 className="font-semibold mb-2">Contacto</h4>
          <p className="text-sm">
            contacto@centroshalom.cl
          </p>
        </div>

      </div>

      <div className="text-center text-xs mt-8 opacity-50">
        © 2026 Centro Shalom
      </div>

    </footer>
  );
}