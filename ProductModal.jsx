import React, { useEffect, useState } from "react";

export default function ProductModal({ initial = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    rating: ""
  });

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || "",
        brand: initial.brand || "",
        category: initial.category || "",
        price: initial.price || "",
        rating: initial.rating || ""
      });
    }
  }, [initial]);

  function change(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price||0), rating: Number(form.rating||0) };
    onSubmit(payload);
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999
    }}>
      <form onSubmit={submit} style={{ background: "#fff", padding: 20, borderRadius: 8, width: 420, maxWidth: "95%" }}>
        <h3>{initial ? "Update Product" : "Add Product"}</h3>

        <label style={{ display: "block", marginTop: 10 }}>
          Name
          <input name="name" value={form.name} onChange={change} required />
        </label>

        <label style={{ display: "block", marginTop: 10 }}>
          Brand
          <input name="brand" value={form.brand} onChange={change} required />
        </label>

        <label style={{ display: "block", marginTop: 10 }}>
          Category
          <input name="category" value={form.category} onChange={change} />
        </label>

        <label style={{ display: "block", marginTop: 10 }}>
          Price
          <input name="price" type="number" value={form.price} onChange={change} />
        </label>

        <label style={{ display: "block", marginTop: 10 }}>
          Rating
          <input name="rating" type="number" step="0.1" value={form.rating} onChange={change} />
        </label>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 14 }}>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" style={{ background: "#1f7a8c", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 6 }}>
            {initial ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
