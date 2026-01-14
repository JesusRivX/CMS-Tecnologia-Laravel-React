import { Navigate, Outlet } from "react-router-dom";
import useCMS from "../hooks/useCMS";

export default function ProtectedRoute() {
  const { authenticated, isLoading } = useCMS();

  // Mientras SWR valida el token
  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500">Verificando sesión...</p>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
