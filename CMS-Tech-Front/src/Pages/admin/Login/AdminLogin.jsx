import { useState } from "react";
import useCMS from "../../../hooks/useCMS";

export default function AdminLogin() {
  const { login } = useCMS();
  const [errores, setErrores] = useState([]);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    login(form, setErrores);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Admin Login
        </h1>
        <p className="text-gray-500 text-center mt-2">
          Accede al panel administrativo
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-600">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full px-4 py-2 rounded-lg border 
                         focus:outline-none focus:ring-2 focus:ring-[#bf4438]/40"
              placeholder="admin@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full px-4 py-2 rounded-lg border 
                         focus:outline-none focus:ring-2 focus:ring-[#bf4438]/40"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#bf4438] hover:bg-[#a63a30]
                       text-white py-2.5 rounded-lg font-bold transition"
          >
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
