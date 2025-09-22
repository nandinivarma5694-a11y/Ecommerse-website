import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

const API = "http://localhost:5000";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({});
  const [filters, setFilters] = useState({
    brand: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "price",
    order: "asc",
    page: 1,
    limit: 6
  });
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadMeta();
    loadProducts();
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    loadProducts();
  }, [filters]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  async function loadMeta() {
    const r = await fetch(`${API}/meta`);
    const j = await r.json();
    setBrands(j.brands || []);
    setCategories(j.categories || []);
  }

  async function loadProducts() {
    const params = new URLSearchParams();
    for (const key of Object.keys(filters)) {
      if (filters[key] !== "" && filters[key] !== null) params.set(key, filters[key]);
    }
    const r = await fetch(`${API}/products?${params.toString()}`);
    const j = await r.json();
    setProducts(j.data);
    setMeta(j.meta || {});
  }

  function handleFilterChange(e) {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value, page: 1 }));
  }

  function handlePage(delta) {
    setFilters(prev => ({ ...prev, page: Math.max(1, prev.page + delta) }));
  }

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) return prev.map(p => p.id === product.id ? { ...p, quantity: (p.quantity||1)+1 } : p);
      return [...prev, { ...product, quantity: 1 }];
    });
    alert(`${product.name} added to cart`);
  }
  async function handleAddUpdate(data) {
    if (editing) {
      const r = await fetch(`${API}/products/${editing.id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data)
      });
      if (r.ok) {
        setModalOpen(false);
        setEditing(null);
        loadProducts();
      }
    } else {
      const r = await fetch(`${API}/products`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data)
      });
      if (r.ok) {
        setModalOpen(false);
        loadProducts();
      }
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    await fetch(`${API}/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  function openEdit(prod) {
    setEditing(prod);
    setModalOpen(true);
  }

  return (
    <>
        <div style={{ maxWidth: 1200, margin: "20px auto", padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
          <select name="brand" value={filters.brand} onChange={handleFilterChange}>
            <option value="">All Brands</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>

          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <input name="minPrice" placeholder="Min price" value={filters.minPrice} onChange={handleFilterChange} />
          <input name="maxPrice" placeholder="Max price" value={filters.maxPrice} onChange={handleFilterChange} />

          <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
            <option value="price">Sort by Price</option>
            <option value="brand">Sort by Brand</option>
            <option value="name">Sort by Name</option>
          </select>

          <select name="order" value={filters.order} onChange={handleFilterChange}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

          <button onClick={() => { setModalOpen(true); setEditing(null); }} style={{ background: "#b88e2f", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 6 }}>
            + Add Product
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => addToCart(p)}
              onEdit={() => openEdit(p)}
              onDelete={() => handleDelete(p.id)}
            />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 20 }}>
          <button onClick={() => handlePage(-1)} disabled={meta.page <= 1}>Prev</button>
          <div>Page {meta.page || 1} / {meta.totalPages || 1}</div>
          <button onClick={() => handlePage(1)} disabled={meta.page >= meta.totalPages}>Next</button>
        </div>
      </div>

      {modalOpen && (
        <ProductModal
          initial={editing}
          onClose={() => { setModalOpen(false); setEditing(null); }}
          onSubmit={handleAddUpdate}
        />
      )}
    </>
  );
}
