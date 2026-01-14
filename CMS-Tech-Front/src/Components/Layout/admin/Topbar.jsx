export default function Topbar() {
    return (
        <header className="topbar">
            <div className="topbar__search">
                <span style={{ opacity: 0.7 }}>🔍</span>
                <input placeholder="Search for products, categories, offers..." />
            </div>

            <div className="topbar__right">
                <div className="topbar__pill" title="Settings">⚙️</div>
                <div className="topbar__pill" title="Notifications">🔔</div>

                <div className="topbar__user">
                    <div className="topbar__avatar">A</div>
                    <div>
                        <div className="topbar__name">Admin</div>
                        <div className="topbar__role">Administrador</div>
                    </div>
                </div>
            </div>
        </header>
    );
}

