import { NavLink } from "react-router-dom";
import useCMS from "../../../hooks/useCMS";

const Item = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      isActive ? "sidebar__link active" : "sidebar__link"
    }
  >
    <span className="sidebar__icon">{icon}</span>
    {label}
  </NavLink>
);

export default function Sidebar() {
  const { logout } = useCMS();

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">CMS</div>
        <div>
          <div className="sidebar__title">Tech Admin</div>
          <div className="sidebar__subtitle">Panel</div>
        </div>
      </div>

      <div className="sidebar__section">Main menu</div>
      <nav className="sidebar__nav">
        <Item to="/admin/dashboard" icon="🏠" label="Dashboard" />
        <Item to="/admin/productos" icon="📦" label="Productos" />
        <Item to="/admin/ofertas" icon="🏷️" label="Ofertas" />
      </nav>

      <div className="sidebar__section">Administration</div>
      <nav className="sidebar__nav">
        <Item to="/admin/categorias" icon="🗂️" label="Categorías" />
        <Item to="/admin/marcas" icon="🏢" label="Marcas" />
        <Item to="/admin/pedidos" icon="🧾" label="Pedidos" />
        <Item to="/admin/usuarios" icon="👤" label="Usuarios" />
      </nav>

      <div className="sidebar__footer">
        <button className="sidebar__logout" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
