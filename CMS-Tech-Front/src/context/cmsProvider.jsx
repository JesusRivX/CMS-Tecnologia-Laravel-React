import { createContext } from "react";
import useSWR from "swr";
import apiAxios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const CmsContext = createContext();
const token = localStorage.getItem("AUTH_TOKEN");
const fetcher = (url) =>
  apiAxios
    .get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => res.data.data);

const CmsProvider = ({ children }) => {
  const navigate = useNavigate();

  const { data: products, isLoading: isLoadingProducts } = useSWR(
    "/products",
    fetcher,
    { refreshInterval: 10000 }
  );

  const totalProducts = products ? products.length : 0;

  const { data: categories, isLoading: isLoadingCategories } = useSWR(
    "/categories",
    fetcher,
    { refreshInterval: 10000 }
  );

  const userFetcher = () =>
    apiAxios("/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => res.data);

  const {
    data: user,
    error,
    mutate,
    isLoading,
  } = useSWR(token ? "/user" : null, userFetcher);

  const login = async (datos, setErrores) => {
    try {
      const { data } = await apiAxios.post("/login", datos);

      localStorage.setItem("AUTH_TOKEN", data.token);
      await mutate();

      setErrores([]);
      toast.success("Iniciando sesión...");
      navigate("/admin/dashboard");
    } catch (error) {
      const errores = error.response?.data?.errors;
      if (errores) {
        const mensajes = Object.values(errores).flat();
        setErrores(mensajes);
        mensajes.forEach((m) => toast.error(m));
      } else {
        toast.error("Credenciales incorrectas");
      }
    }
  };

  const logout = async () => {
    localStorage.removeItem("AUTH_TOKEN");
    await mutate(null, false);
    navigate("/admin/login");
  };

  const handleToggleStatus = async (id) => {
    try {
      await apiAxios.put(`/products/${id}`);
      toast.success("Estado actualizado");
    } catch (error) {
      toast.error("Error al actualizar");
    }
  };

  return (
    <CmsContext.Provider
      value={{
        products,
        isLoadingProducts,
        totalProducts,
        categories,
        isLoadingCategories,
        handleToggleStatus,
        user,
        isLoading,
        login,
        logout,
        authenticated: !!user,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export default CmsProvider;
