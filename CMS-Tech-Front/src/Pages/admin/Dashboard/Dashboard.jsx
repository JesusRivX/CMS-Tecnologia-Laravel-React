import "./dashboard.css";
import useProducts from "../../../hooks/useCMS";
import { useMemo } from "react";

export default function Dashboard() {
  const { totalProducts } = useProducts();
  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1 className="page__title">Dashboard</h1>
          <p className="page__sub">Resumen general de la tienda</p>
        </div>
      </div>

      <div className="dashGrid">
        <div className="dashCard">
          <div className="dashCard__title">Productos</div>
          <div className="dashCard__value">{totalProducts}</div>
          <div className="dashCard__hint">Total registrados</div>
        </div>

        <div className="dashCard">
          <div className="dashCard__title">Stock bajo</div>
          <div className="dashCard__value">9</div>
          <div className="dashCard__hint">Variantes por reponer</div>
        </div>

        <div className="dashCard">
          <div className="dashCard__title">Pedidos</div>
          <div className="dashCard__value">24</div>
          <div className="dashCard__hint">En las últimas 24h</div>
        </div>

        <div className="dashCard">
          <div className="dashCard__title">Ventas</div>
          <div className="dashCard__value">S/ 3,450</div>
          <div className="dashCard__hint">Esta semana</div>
        </div>
      </div>

      <div className="dashPanels">
        <section className="panel">
          <h3>Acciones rápidas</h3>
          <div className="quickActions">
            <button className="btn">Ver productos</button>
            <button className="btn btn--primary">+ Agregar producto</button>
            <button className="btn">Ver pedidos</button>
          </div>
        </section>

        <section className="panel">
          <h3>Actividad reciente</h3>
          <div className="simpleTable">
            <div className="simpleRow simpleHead">
              <span>Evento</span>
              <span>Usuario</span>
              <span>Hora</span>
            </div>
            <div className="simpleRow">
              <span>Producto actualizado</span>
              <span>admin</span>
              <span>Hace 10 min</span>
            </div>
            <div className="simpleRow">
              <span>Stock ajustado</span>
              <span>admin</span>
              <span>Hace 1h</span>
            </div>
            <div className="simpleRow">
              <span>Nueva marca creada</span>
              <span>admin</span>
              <span>Ayer</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
