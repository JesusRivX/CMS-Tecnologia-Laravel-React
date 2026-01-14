import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Layout/admin/Sidebar";
import Topbar from "../Components/Layout/admin/Topbar";
import "../Components/Layout/admin/adminLayout.css";

export default function AdminLayout() {
    return (
    <div className="admin">
        <Sidebar />
        <div className="admin__content">
        <Topbar />
        <main className="admin__main">
            <Outlet />
        </main>
        </div>
    </div>
    );
}

