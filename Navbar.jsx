import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ cart = [], removeFromCart }) {
  const navigate = useNavigate();

  return (
    <nav style={{ background: "#333", padding: "10px 20px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>🛋 MyStore</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
        <Link to="/shop" style={{ color: "#fff", textDecoration: "none" }}>Shop</Link>
        <Link to="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link>
        <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}

export default Navbar;
