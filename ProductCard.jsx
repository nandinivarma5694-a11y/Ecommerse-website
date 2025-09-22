import React from "react";

export default function ProductCard({ product, onAdd, onEdit, onDelete }) {
  return (
    <div style={{
      position: "relative",
      border: "1px solid #eee",
      borderRadius: 8,
      padding: 12,
      textAlign: "center",
      overflow: "hidden",
      transition: "box-shadow .2s",
    }}
    className="product-card"
    >
      <img src={product.img || "/images/static-product.jpg"} alt={product.name} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 6 }} />

      <h3 style={{ margin: "10px 0 6px" }}>{product.name}</h3>
      <p style={{ margin: 0, color: "#666" }}>{product.brand} • {product.category}</p>
      <p style={{ fontWeight: "700", marginTop: 8 }}>Rp {Number(product.price).toLocaleString("id-ID")}</p>

      <div style={{ marginTop: 8 }}>
        <button onClick={onAdd} style={{ padding: "6px 10px", borderRadius: 6, border: "none", background: "#d4a373", color: "#fff", cursor: "pointer" }}>
          Add to cart
        </button>
      </div>
      <div style={{
        position: "absolute",
        top: 8,
        right: 8,
        display: "flex",
        gap: 6,
        opacity: 0,
        transition: "opacity .15s",
      }} className="card-icons"
      >
        <button onClick={onEdit} title="Edit" style={{ border: "none", background:"#fff", padding:6, borderRadius:6, cursor:"pointer" }}>✏️</button>
        <button onClick={onDelete} title="Delete" style={{ border: "none", background:"#fff", padding:6, borderRadius:6, cursor:"pointer" }}>🗑️</button>
      </div>

      <style>{`
        .product-card:hover { box-shadow: 0 6px 18px rgba(0,0,0,0.08); }
        .product-card:hover .card-icons { opacity: 1; }
      `}</style>
    </div>
  );
}
