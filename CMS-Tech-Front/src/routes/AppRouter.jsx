import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

import Home from "../Pages/public/Home/Home";
import PublicProducts from "../Pages/public/Home/PublicProducts";
import Dashboard from "../Pages/admin/Dashboard/Dashboard";
import AdminLogin from "../Pages/admin/Login/AdminLogin";

import ProductsList from "../Pages/admin/Products/ProductsList";
import OffersList from "../Pages/admin/Offers/OffersList";

import ProductCreate from "../Pages/admin/Products/ProductCreate";

export default function AppRouter() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<PublicProducts />} />
      </Route>

      {/* LOGIN */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ADMIN PROTEGIDO */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="productos" element={<ProductsList />} />
          <Route path="productos/nuevo" element={<ProductCreate />} />
          <Route path="ofertas" element={<OffersList />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
