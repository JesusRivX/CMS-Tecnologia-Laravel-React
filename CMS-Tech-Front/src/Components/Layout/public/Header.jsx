import logo from "/image/logo.png";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Electro Shop - tienda de tecnología"
            className="w-12 h-auto"
          />
          <span className="font-semibold text-lg">ELECTRO SHOP</span>
        </div>

        {/* Menú desktop */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-500">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/productos" className="hover:text-blue-500">
              Productos
            </Link>
          </li>
          <li>
            <Link to="/nosotros" className="hover:text-blue-500">
              Nosotros
            </Link>
          </li>
          <li>
            <Link to="/contacto" className="hover:text-blue-500">
              Contacto
            </Link>
          </li>
        </ul>

        {/* Botón Cuenta (desktop) */}
        <div className="hidden md:block">
          <Link
            to="/admin/login"
            className="border px-4 py-2 rounded text-black hover:bg-gray-200 transition"
          >
            Iniciar Sesión
          </Link>
        </div>

        {/* Botón hamburguesa */}
        <button
          className="md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Menú móvil */}
        <div
          className={`
            absolute top-full left-0 w-full bg-white shadow-md z-50
            md:hidden transition-all duration-300 ease-in-out
            ${
              open
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0 overflow-hidden"
            }
          `}
        >
          <ul className="flex flex-col gap-4 px-6 py-6 font-medium">
            <li>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="block hover:text-blue-500"
              >
                Inicio
              </Link>
            </li>

            <li>
              <Link
                to="/productos"
                onClick={() => setOpen(false)}
                className="block hover:text-blue-500"
              >
                Productos
              </Link>
            </li>

            <li>
              <Link
                to="/nosotros"
                onClick={() => setOpen(false)}
                className="block hover:text-blue-500"
              >
                Nosotros
              </Link>
            </li>

            <li>
              <Link
                to="/contacto"
                onClick={() => setOpen(false)}
                className="block hover:text-blue-500"
              >
                Contacto
              </Link>
            </li>

            {/* Cuenta móvil */}
            <li className="pt-2">
              <Link
                to="/admin/login"
                onClick={() => setOpen(false)}
                className="block text-center border px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                Iniciar Sesión
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
