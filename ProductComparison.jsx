import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import sofaImg from './images/sofa.jpeg';
import bedImg from './images/bed.jpeg';

const initialProducts = [
  { id: 1, name: "Augusta Sofa", img: bedImg, price: 2500000, rating: 4.7 },
  { id: 2, name: "Outdoor Sofa Set", img: sofaImg, price: 2200000, rating: 4.3 },
];

const ProductComparison = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [message, setMessage] = useState(""); 

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => [...prev, { ...product, price: product.price || 0 }]);
    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(""), 2000);
  };

  const removeFromCart = (index) => {
    const removedItem = cart[index];
    setCart(prev => prev.filter((_, i) => i !== index));
    setMessage(`${removedItem.name} removed from cart!`);
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "center", margin: "30px auto", maxWidth: "1200px", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ flex: 1, textAlign: "center", border: "1px solid #eee", padding: "15px", borderRadius: "8px" }}>
            <img 
              src={product.img} 
              alt={product.name} 
              style={{ width: "150px", marginBottom: "10px" }} 
            />
            <h3>{product.name}</h3>
            <p style={{ color: "#ff9900", fontWeight: "bold" }}>
              ⭐ {product.rating || "-"}
            </p>
            <p>Rp {product.price?.toLocaleString("id-ID") || "0"}</p>
            <button
              onClick={() => addToCart(product)}
              style={{
                padding: "8px 15px",
                background: "#d4a373",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}

        <div style={{ flex: 1, textAlign: "center" }}>
          <button
            onClick={() => navigate("/shop")}
            style={{
              padding: "10px 20px",
              background: "#b88e2f",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            + Add A Product
          </button>
        </div>
      </div>

      {message && (
        <div style={{ maxWidth: "800px", margin: "10px auto", padding: "10px", background: "#ff6141de", color: "#fff", textAlign: "center", borderRadius: "5px" }}>
          {message}
        </div>
      )}

      <div style={{ maxWidth: "800px", margin: "30px auto" }}>
        <h2>Cart Items ({cart.length})</h2>
        {cart.length === 0 && <p>Your cart is empty</p>}
        {cart.map((item, index) => (
          <div key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px", borderBottom: "1px solid #ddd" }}>
            <span>{item.name}</span>
            <span>Rp {item.price?.toLocaleString("id-ID") || "0"}</span>
            <button
              onClick={() => removeFromCart(index)}
              style={{ padding: "5px 10px", background: "#f44336", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductComparison;
