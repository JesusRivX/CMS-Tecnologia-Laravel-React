import right from "/image/imageRight.png";
import left from "/image/imageLeft.png";
import Principal from "./Principal";
import { categories } from "../../../data/categories.data";
import { benefits } from "../../../data/benefit.data";
import { offers } from "../../../data/offers.data";
import useSWR from "swr";
import apiAxios from "../../../api/axios";

const HomeMain = () => {
  const fetcher = () =>
    apiAxios.get("/products/public").then((res) => res.data.data);
  const {
    data: products,
    error,
    isLoading,
  } = useSWR("/products/public", fetcher, {
    refreshInterval: 10000,
  });
  if (isLoading) return <p>Cargando productos...</p>;
  console.log(products);

  return (
    <main className="font-[Poppins] max-w-7xl mx-auto px-6" role="main">
      <Principal />

      {/* CATEGORÍA */}
      <section aria-labelledby="categorias-title" className="py-16">
        <header className="mb-10">
          <h2 id="categorias-title" className="text-3xl font-bold">
            Nuestras Categorías
          </h2>
          <p className="mt-3 text-gray-600 md:max-w-1/2">
            Explora nuestras categorías y encuentra la tecnología perfecta para
            cada necesidad. Equipos de alto rendimiento y soluciones para el
            hogar.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map(({ id, name, description, image }) => (
            <article
              key={id}
              className="rounded-lg p-4 hover:shadow-md transition bg-[#f2f3f2]"
            >
              <img
                src={`/image/${image}`}
                alt="PC y laptops de alto rendimiento"
                className="mb-4 rounded mx-auto"
                loading="lazy"
              />
              <h3 className="text-lg font-medium text-center">{name}</h3>
              <p className="text-sm text-gray-600 mt-2 text-center">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section aria-labelledby="beneficios-title" className="py-16">
        <header className="mb-10">
          <h2 id="beneficios-title" className="text-3xl font-bold">
            Nuestros Beneficios
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map(({ id, title, description, icon }) => (
            <article
              key={id}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <span className="material-symbols-outlined text-6xl mb-3">
                {icon}
              </span>
              <h3 className="font-medium text-lg">{title}</h3>
              <p className="text-sm text-gray-600 mt-2">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OFERTAS */}
      <section aria-labelledby="ofertas-title" className="py-16">
        <header className="mb-10">
          <h2 id="ofertas-title" className="text-3xl font-bold">
            Ofertas Especiales
          </h2>
        </header>
        {/* agregar slider infinito */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-[425px]:text-center">
          {offers.map(({ id, title, description, promotion, image }) => (
            <article
              key={id}
              className="bg-[#f2f3f2] rounded-lg p-4 flex flex-col min-[425px]:flex-row max-[425px]:items-center"
            >
              <div className="flex flex-1 flex-col justify-center gap-1">
                <span className="text-sm font-semibold border bg-red-700 text-white w-max px-2 rounded max-[425px]:mx-auto">
                  {promotion}
                </span>
                <h3 className="font-medium">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
              <img
                src={`/image/${image}`}
                alt={title}
                className="w-max sm:w-28 h-28 object-contain rounded max-[425px]:mx-auto"
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCTOS */}
      {/* agregar slider manual */}
      <section aria-labelledby="productos-top-title" className="py-16">
        <header className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 id="productos-top-title" className="text-3xl font-bold">
              Productos Top
            </h2>
            <p className="text-gray-600 mt-2">
              Los productos mejor valorados por nuestros clientes.
            </p>
          </div>

          <a
            href="/productos"
            className="border px-4 py-2 rounded text-black hover:bg-gray-200 transition"
          >
            Ver todos
          </a>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(
            ({ id, brand, name, price, discounted_price, rating, image }) => (
              <article
                key={id}
                className="bg-[#f2f3f2] p-4 rounded-lg shadow-sm"
              >
                <img
                  src={image}
                  alt={name}
                  width={200}
                  height={200}
                  className="mb-4 rounded mx-auto aspect-square object-contain"
                  loading="lazy"
                />
                <p className="text-sm text-gray-500">{brand}</p>
                <h3 className="font-medium">{name}</h3>

                <div className="flex items-center gap-3 mt-2">
                  <span className="font-semibold text-red-700">
                    S/. {discounted_price}
                  </span>
                  <span className="text-sm line-through text-gray-400">
                    S/. {price}
                  </span>
                </div>

                <p className="text-sm text-yellow-500 mt-2">⭐ {rating}</p>
              </article>
            )
          )}
        </div>
      </section>

      {/* MENSAJE DE LA MARCA */}
      <section
        aria-labelledby="brand-message"
        className="relative bg-[#040408] rounded-2xl py-16 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
          <div className="flex justify-center lg:justify-start">
            <img
              src={left}
              alt=""
              aria-hidden="true"
              className="w-48 md:w-56 lg:w-64 object-contain"
            />
          </div>

          <div className="text-center lg:text-center px-4">
            <h2
              id="brand-message"
              className="font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)]"
            >
              Tecnología que impulsa tu día a día
            </h2>

            <p className="mt-4 text-white text-[clamp(1rem,2.2vw,1.2rem)]">
              En <strong>Electro Shop</strong> conectamos innovación, calidad y
              confianza para ofrecerte los mejores productos tecnológicos del
              mercado.
            </p>
          </div>

          <div className="hidden lg:flex justify-end">
            <img
              src={right}
              alt=""
              aria-hidden="true"
              className="w-64 object-contain"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
export default HomeMain;
