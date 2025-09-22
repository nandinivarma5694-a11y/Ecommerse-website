import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Product not found</h2>;
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <Link to="/" style={{ color: "#b88e2f", textDecoration: "none" }}>← Back to Shop</Link>
      <div style={{ display: "flex", marginTop: "20px", gap: "30px" }}>
        <img src={product.img} alt={product.name} style={{ width: "400px", borderRadius: "8px" }} />
        <div>
          <h1>{product.name}</h1>
          <p style={{ fontSize: "20px", color: "#777" }}>Rp {product.price.toLocaleString("id-ID")}</p>
          <p style={{ marginTop: "15px" }}>{product.description}</p>
          <button
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              border: "none",
              background: "#b88e2f",
              color: "white",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
