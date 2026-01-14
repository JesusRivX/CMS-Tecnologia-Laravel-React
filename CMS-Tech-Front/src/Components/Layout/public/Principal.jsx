import principal from "/image/principal.png";

const Principal = () => {
  return (
    <section className="relative bg-[#f2f3f2] flex items-center rounded-2xl my-6 py-16">
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 items-center">
        <div className="space-y-6">
          <h1 className="uppercase font-bold text-[clamp(1.8rem,3.5vw,2.5rem)] leading-tight text-red-700">
            La tecnología que necesitas, cuando la necesitas
          </h1>

          <p className="text-[clamp(1rem,2vw,1.1rem)] text-black">
            Descubre una amplia variedad de dispositivos electrónicos diseñados
            para mejorar tu productividad, entretenimiento y estilo de vida.
            Innovación, calidad y confianza en un solo lugar.
          </p>

          <a
            href="#"
            className="inline-block bg-black hover:bg-gray-800 transition text-white px-6 py-3 rounded-md font-semibold"
          >
            Explorar Productos
          </a>
        </div>

        {/* Imagen lateral */}
        <div className="flex justify-center md:justify-end">
          <img
            src={principal}
            alt="Dispositivos tecnológicos modernos"
            className="w-64 sm:w-72 md:w-80 object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
export default Principal;
