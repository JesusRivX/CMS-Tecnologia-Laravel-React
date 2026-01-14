const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Marca */}
        <div>
          <h3 className="text-white text-lg font-semibold">Electro Shop</h3>
          <p className="text-sm mt-3 text-gray-400">
            Tu tienda de tecnología confiable. Equipos, accesorios y soluciones
            para cada etapa de tu vida digital.
          </p>
        </div>

        {/* Categorías */}
        <nav aria-label="Categorías del sitio">
          <h4 className="text-white font-medium mb-3">Categorías</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                PC y Laptops
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Celulares
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Accesorios
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Electrodomésticos
              </a>
            </li>
          </ul>
        </nav>

        {/* Soporte */}
        <nav aria-label="Soporte">
          <h4 className="text-white font-medium mb-3">Soporte</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Centro de ayuda
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Garantía
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Términos y condiciones
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Política de privacidad
              </a>
            </li>
          </ul>
        </nav>

        {/* Contacto */}
        <address className="not-italic space-y-2">
          <h4 className="text-white font-medium mb-3">Contáctanos</h4>
          <p className="text-sm">Perú</p>
          <p className="text-sm">+51 999 999 999</p>
          <p className="text-sm">soporte@electroshop.pe</p>
        </address>
      </div>

      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Electro Shop. Todos los derechos
        reservados.
      </div>
    </footer>
  );
};
export default Footer;
