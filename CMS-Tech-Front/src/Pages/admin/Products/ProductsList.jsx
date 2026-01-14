import { useNavigate } from "react-router-dom";
import useProducts from "../../../hooks/useCMS";
import "../adminTable.css";

export default function ProductsList() {
  const nav = useNavigate();

  const { products, isLoadingProducts, totalProducts, handleToggleStatus } =
    useProducts();
  if (isLoadingProducts) return <p>Cargando productos...</p>;

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1 className="page__title">Productos</h1>
          <p className="page__sub">Total: {totalProducts}</p>
        </div>

        <div className="page__actions">
          <button className="btn">Exportar</button>
          <button
            className="btn btn--primary"
            onClick={() => nav("/admin/productos/nuevo")}
          >
            + Agregar producto
          </button>
        </div>
      </div>

      <div className="filters">
        <input className="input" placeholder="Buscar por nombre o SKU..." />

        <select className="select">
          <option>Categoría</option>
          <option>PC y Laptops</option>
          <option>Accesorios</option>
        </select>

        <select className="select">
          <option>Marca</option>
          <option>Lenovo</option>
          <option>Sony</option>
          <option>Logitech</option>
        </select>

        <select className="select">
          <option>Estado</option>
          <option>PUBLICADO</option>
          <option>BORRADOR</option>
          <option>ARCHIVADO</option>
        </select>

        <button className="btn btn--ghost">Limpiar</button>
      </div>

      <div className="tableWrap">
        <table className="tablePro">
          <thead>
            <tr>
              <th style={{ width: 40 }}></th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Marca</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th style={{ width: 120 }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {products.map(
              ({
                id,
                category,
                name,
                price,
                image,
                brand,
                stock,
                available,
              }) => {
                return (
                  <tr key={id}>
                    <td>
                      <input type="checkbox" />
                    </td>

                    <td>
                      <div className="prod">
                        <div className="prod__img">
                          <img src={image} alt={name} />
                        </div>
                        <div>
                          <div className="prod__name">{name}</div>
                        </div>
                      </div>
                    </td>

                    <td>{category?.name}</td>
                    <td>{brand}</td>
                    <td>S/ {price}</td>

                    <td className={stock <= 3 ? "textWarn" : ""}>{stock}</td>

                    {/* ESTADO */}
                    <td>
                      <button
                        className={`badge ${
                          available ? "badge--ok" : "badge--off"
                        }`}
                        onClick={() => handleToggleStatus(id)}
                      >
                        {available ? "Publicado" : "No publicado"}
                      </button>
                    </td>

                    {/* ACCIONES */}
                    <td>
                      <div className="actions">
                        <button
                          className="iconBtn iconBtn--edit"
                          title="Editar"
                          // onClick={() => editProduct(id)}
                        >
                          ✏️
                        </button>

                        <button
                          className="iconBtn iconBtn--delete"
                          title="Eliminar"
                          // onClick={() => deleteProduct(id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>

        <div className="pager">
          <span>
            1–{totalProducts} de {totalProducts}
          </span>

          <div className="pager__btns">
            <button className="btn btn--ghost">Anterior</button>
            <button className="btn btn--ghost">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
}
