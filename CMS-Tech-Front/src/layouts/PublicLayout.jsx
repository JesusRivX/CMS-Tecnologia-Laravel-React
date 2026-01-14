import { Outlet } from "react-router-dom";
import Header from "../Components/Layout/public/Header";
import Footer from "../Components/Layout/public/Footer";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col font-[Poppins] bg-gray-50">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
