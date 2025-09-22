import React, { useState, useEffect } from "react";
import Sylth from './images/chair.jpeg'
import img1 from './images/Leviosa.jpeg'
import img2 from './images/Lolito.jpeg'
import img3 from './images/Respira.jpeg'
import img4 from './images/Syltherines.jpeg'
import img5 from './images/OIP.jpeg'
import img6 from './images/OIP (1).jpeg'
import img7 from './images/dining.jpeg'
import img8 from './images/bed.jpeg'
import img9 from './images/room1.jpeg'
import img10 from './images/sofa.jpeg'
import img11 from './images/chair.jpeg'
import img12 from './images/room3.jpeg'

export default function ShopPage() {
  const initialProducts = [
    { id: 1, name: "Syltherine", price: 2500000, img: Sylth, tag: "30% OFF" },
    { id: 2, name: "Leviosa", price: 2500000, img: img1 },
    { id: 3, name: "Lolito", price: 7000000, img: img2, tag: "NEW" },
    { id: 4, name: "Respira", price: 500000, img: img3 },
    { id: 5, name: "Syltherine", price: 2500000, img: img4, tag: "30% OFF" },
    { id: 6, name: "Leviosa", price: 2500000, img: img5 },
    { id: 7, name: "Lolito", price: 7000000, img: img6 },
    { id: 8, name: "DoubleBed", price: 900000, img: img7, tag: "HOT" },
    { id: 9, name: "Respira", price: 600000, img: img8, tag: "20% OFF" },
    { id: 10, name: "Sofa", price: 800000, img: img9, tag: "Trending" },
    { id: 11, name: "Respira", price: 300000, img: img10},
    { id: 12, name: "Leviosa", price: 100000, img: img11},
    { id: 13, name: "Lotito", price: 300000, img: img12},
  ];

  const [products, setProducts] = useState(initialProducts);
  const [sortType, setSortType] = useState("default");
  const [priceFilter, setPriceFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let filtered = [...initialProducts];

    if (priceFilter === "low") {
      filtered = filtered.filter((p) => p.price < 2000000);
    } else if (priceFilter === "mid") {
      filtered = filtered.filter((p) => p.price >= 2000000 && p.price <= 5000000);
    } else if (priceFilter === "high") {
      filtered = filtered.filter((p) => p.price > 5000000);
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortType === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortType === "popularity") {
      filtered.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }

    setProducts(filtered);
  }, [sortType, priceFilter, searchTerm]);

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <div style={{ textAlign: "center", padding: "50px 20px", background: "#f9f9f9" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Shop</h1>
        <p style={{ color: "#777" }}>Home &gt; Shop</p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", padding: "15px 40px", background: "#f4f1eb", flexWrap: "wrap", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "8px 16px", border: "1px solid #ddd", flex: "1 1 200px" }}
        />

        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
          style={{ padding: "8px 16px", border: "1px solid #ddd", flex: "1 1 200px" }}
        >
          <option value="all">All Prices</option>
          <option value="low">Below Rp 2.000.000</option>
          <option value="mid">Rp 2.000.000 - 5.000.000</option>
          <option value="high">Above Rp 5.000.000</option>
        </select>

        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          style={{ padding: "8px 16px", border: "1px solid #ddd", flex: "1 1 200px" }}
        >
          <option value="default">Default Sorting</option>
          <option value="price-asc">Sort by Price: Low to High</option>
          <option value="price-desc">Sort by Price: High to Low</option>
          <option value="popularity">Sort by Popularity</option>
        </select>
      </div>

      <div style={{ padding: "0 40px", marginTop: "10px", color: "#555" }}>
        Showing {products.length} results
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          padding: "40px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "8px",
              overflow: "hidden",
              background: "#fff",
              position: "relative",
              cursor: "pointer",
            }}
          >
            {p.tag && (
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: "#e97171",
                  color: "#fff",
                  fontSize: "12px",
                  padding: "4px 8px",
                  borderRadius: "4px",
                }}
              >
                {p.tag}
              </span>
            )}
            <img src={p.img} alt={p.name} style={{ width: "100%", height: "250px", objectFit: "cover" }} />
            <div style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "16px", marginBottom: "5px" }}>{p.name}</h3>
              <p style={{ color: "#777", marginBottom: "10px" }}>Rp {p.price.toLocaleString("id-ID")}</p>
              <button
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "none",
                  background: "#b88e2f",
                  color: "#fff",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}  