import "../adminTable.css";


const demoOffers = [
    { id: 1, name: "Semana Tech -10%", type: "PORCENTAJE", value: "10%", range: "01/01 - 07/01", scope: "Categoría: Accesorios", status: "ACTIVA" },
    { id: 2, name: "Laptop Oferta", type: "MONTO", value: "S/ 300", range: "10/01 - 15/01", scope: "Producto: Laptop Gamer X", status: "PROGRAMADA" },
];

export default function OffersList() {
    return (
        <div className="page">
            <div className="page__head">
                <div>
                    <h1 className="page__title">Ofertas</h1>
                    <p className="page__sub">Total: {demoOffers.length}</p>
                </div>

                <div className="page__actions">
                    <button className="btn">+ Crear oferta</button>
                </div>
            </div>

            <div className="filters">
                <input className="input" placeholder="Buscar oferta..." />
                <select className="select">
                    <option>Estado</option>
                    <option>ACTIVA</option>
                    <option>PROGRAMADA</option>
                    <option>EXPIRADA</option>
                    <option>DESACTIVADA</option>
                </select>
                <select className="select">
                    <option>Tipo</option>
                    <option>PORCENTAJE</option>
                    <option>MONTO</option>
                </select>
                <button className="btn btn--ghost">Limpiar</button>
            </div>

            <div className="tableWrap">
                <table className="tablePro">
                    <thead>
                        <tr>
                            <th>Oferta</th>
                            <th>Tipo</th>
                            <th>Valor</th>
                            <th>Vigencia</th>
                            <th>Aplica a</th>
                            <th>Estado</th>
                            <th style={{ width: 80 }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {demoOffers.map((o) => (
                            <tr key={o.id}>
                                <td>{o.name}</td>
                                <td>{o.type}</td>
                                <td>{o.value}</td>
                                <td>{o.range}</td>
                                <td>{o.scope}</td>
                                <td>
                                    <span className={`badge ${o.status === "ACTIVA" ? "badge--ok" : o.status === "PROGRAMADA" ? "badge--mid" : "badge--off"}`}>
                                        {o.status}
                                    </span>
                                </td>
                                <td><button className="iconBtn">⋯</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
