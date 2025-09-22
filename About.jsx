import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import sofaImg from './images/sofa.jpeg';
import bedImg from './images/bed.jpeg';

const initialProducts = [
  { id: 1, name: "Augusta Sofa", img: bedImg, price: 2500000, rating: 4.7 },
  { id: 2, name: "Outdoor Sofa Set", img: sofaImg, price: 2200000, rating: 4.3 },
];

const About = () => {
  const navigate = useNavigate();
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(prev =>
        prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      setCart(prev => [...prev, { ...product, quantity: 1 }]);
    }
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
      <section style={{ backgroundImage: `url(${sofaImg})`, backgroundSize: 'cover', padding: '60px 20px', textAlign: 'center', color: '#fff' }}>
        <h1>About Us & Product Comparison</h1>
        <p style={{ marginTop: '10px' }}>Home &gt; About & Compare</p>
      </section>

      <section style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <h2>Who We Are</h2>
        <p style={{ maxWidth: "800px", margin: "20px auto", lineHeight: "1.8", color: "#555" }}>
          At Furniro, we offer a wide selection of furniture made from high-quality materials. Modern, classic, or minimalist pieces – we have something for every taste.
        </p>

        <h2 style={{ marginTop: "40px" }}>Our Mission</h2>
        <p style={{ maxWidth: "800px", margin: "20px auto", lineHeight: "1.8", color: "#555" }}>
          We aim to provide durable furniture at affordable prices, enhancing your space and standing the test of time.
        </p>

        <h2 style={{ marginTop: "40px" }}>Why Choose Us</h2>
        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px", color: "#555" }}>
          <li>✔ High Quality Materials</li>
          <li>✔ Warranty Protection for over 2 years</li>
          <li>✔ Free Shipping on orders over $100</li>
          <li>✔ 24/7 Customer Support</li>
        </ul>
      </section>

      <div style={{ display: "flex", justifyContent: "center", margin: "30px auto", maxWidth: "1200px", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ flex: 1, textAlign: "center", border: "1px solid #eee", padding: "15px", borderRadius: "8px" }}>
            <img src={product.img} alt={product.name} style={{ width: "150px", marginBottom: "10px" }} />
            <h3>{product.name}</h3>
            <p style={{ color: "#ff9900", fontWeight: "bold" }}>⭐ {product.rating || "-"}</p>
            <p>Rp {product.price?.toLocaleString("id-ID") || "0"}</p>
            <button
              onClick={() => addToCart(product)}
              style={{ padding: "8px 15px", background: "#d4a373", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
              Add to Cart
            </button>
          </div>
        ))}

        <div style={{ flex: 1, textAlign: "center" }}>
          <button
            onClick={() => navigate("/shop")}
            style={{ padding: "10px 20px", background: "#b88e2f", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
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
            <span>Qty: {item.quantity || 1}</span>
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

export default About;
