import { useState, useMemo } from "react";
import useSWR from "swr";
import apiAxios from "../../../api/axios";

const fetcher = () =>
  apiAxios.get("/products/public").then((res) => res.data.data);

const PublicProducts = () => {
  const {
    data: products,
    error,
    isLoading,
  } = useSWR("/products/public", fetcher, {
    refreshInterval: 10000,
  });

  // filtros
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        p.rating >= minRating
    );
  }, [products, search, minRating]);

  if (isLoading) return <p className="text-center">Cargando productos...</p>;
  if (error) return <p className="text-center text-red-500">Error al cargar</p>;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Productos disponibles
        </h1>
        <p className="text-gray-500 mt-1">
          Explora nuestros productos destacados
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-red-400"
        />

        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="border rounded-lg px-4 py-2 w-full sm:w-48 focus:outline-none"
        >
          <option value={0}>Todas las calificaciones</option>
          <option value={3}>⭐ 3+</option>
          <option value={4}>⭐ 4+</option>
          <option value={5}>⭐ 5</option>
        </select>
      </div>

      {/* Grid productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts
          .slice(0, 4)
          .map(
            ({ id, brand, name, price, discounted_price, rating, image }) => (
              <article
                key={id}
                className="bg-[#f2f3f2] p-4 rounded-lg shadow-sm hover:shadow-md transition"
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
                <h3 className="font-medium text-gray-800 line-clamp-2">
                  {name}
                </h3>

                <div className="flex items-center gap-3 mt-2">
                  <span className="font-semibold text-[#bf4438]">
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
  );
};

export default PublicProducts;
