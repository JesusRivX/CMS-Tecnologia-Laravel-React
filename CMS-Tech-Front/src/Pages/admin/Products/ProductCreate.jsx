import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useCMS from "../../../hooks/useCMS";
import apiAxios from "../../../api/axios";
import "../adminTable.css";
import "./productForm.css";

export default function ProductCreate() {
  const nav = useNavigate();
  const { categories, isLoadingCategories } = useCMS();

  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    discounted_price: "",
    rating: "4.0",
    stock: 0,
    available: 1,
    category_id: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: null }));
  };

  const onImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm((p) => ({ ...p, image: file }));
    setPreview(URL.createObjectURL(file));
    setErrors((p) => ({ ...p, image: null }));
  };

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "El nombre es obligatorio";
    if (!form.brand.trim()) e.brand = "La marca es obligatoria";
    if (!form.category_id) e.category_id = "Selecciona una categoría";

    if (!form.price || Number(form.price) <= 0) {
      e.price = "Ingresa un precio válido";
    }

    if (
      form.discounted_price &&
      Number(form.discounted_price) >= Number(form.price)
    ) {
      e.discounted_price =
        "El precio con descuento debe ser menor al precio normal";
    }

    if (!form.rating || Number(form.rating) < 0 || Number(form.rating) > 5) {
      e.rating = "El rating debe estar entre 0 y 5";
    }

    if (!form.image) e.image = "Debes subir una imagen";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      fd.append(key, value);
    });

    console.log(fd);

    try {
      const response = await apiAxios.post("/products", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log(response);

      nav("/admin/productos");
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoadingCategories) return <p>Cargando categorías...</p>;

  return (
    <div className="page">
      <div className="page__head">
        <h1 className="page__title">Nuevo producto</h1>
      </div>

      <form className="formGrid" onSubmit={onSubmit}>
        <div className="card">
          <h3 className="cardTitle">Información del producto</h3>

          <label className="field">
            <span>Nombre *</span>
            <input name="name" value={form.name} onChange={onChange} />
            {errors.name && <small className="error">{errors.name}</small>}
          </label>

          <div className="row2">
            <label className="field">
              <span>Marca *</span>
              <input name="brand" value={form.brand} onChange={onChange} />
              {errors.brand && <small className="error">{errors.brand}</small>}
            </label>

            <label className="field">
              <span>Categoría *</span>
              <select
                name="category_id"
                value={form.category_id}
                onChange={onChange}
              >
                <option value="">Seleccionar</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.category_id && (
                <small className="error">{errors.category_id}</small>
              )}
            </label>
          </div>

          <div className="row2">
            <label className="field">
              <span>Precio *</span>
              <input
                type="number"
                step="0.01"
                name="price"
                value={form.price}
                onChange={onChange}
              />
              {errors.price && <small className="error">{errors.price}</small>}
            </label>

            <label className="field">
              <span>Precio con descuento</span>
              <input
                type="number"
                step="0.01"
                name="discounted_price"
                value={form.discounted_price}
                onChange={onChange}
              />
              {errors.discounted_price && (
                <small className="error">{errors.discounted_price}</small>
              )}
            </label>
          </div>

          <div className="row2">
            <label className="field">
              <span>Stock</span>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={onChange}
              />
            </label>

            <label className="field">
              <span>Estado</span>
              <select
                name="available"
                value={form.available}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    available: Number(e.target.value),
                  }))
                }
              >
                <option value={1}>Publicado</option>
                <option value={0}>No publicado</option>
              </select>
            </label>
          </div>

          <label className="field">
            <span>Rating (0 – 5)</span>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              name="rating"
              value={form.rating}
              onChange={onChange}
            />
            {errors.rating && <small className="error">{errors.rating}</small>}
          </label>
        </div>

        <div className="card">
          <h3 className="cardTitle">Imagen del producto</h3>

          <label className="field">
            <span>Subir imagen *</span>
            <input type="file" accept="image/*" onChange={onImageChange} />
            {errors.image && <small className="error">{errors.image}</small>}
          </label>

          <div className="imagePreview">
            {preview ? (
              <img src={preview} alt="preview" />
            ) : (
              <div className="imagePlaceholder">
                <span>📷</span>
                <p>Vista previa</p>
              </div>
            )}
          </div>

          <button type="submit" className="btn btn--primary full">
            Guardar producto
          </button>
        </div>
      </form>
    </div>
  );
}
