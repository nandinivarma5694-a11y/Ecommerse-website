import React, { useState, useEffect } from "react";
import axios from "axios"; 
import img1 from './images/chair.jpeg';

export default function ShopPage({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [message, setMessage] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({ name: "", price: "" });

  const staticImg = img1;

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const displayedProducts = products
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (!sortType) return 0;
      if (sortType === "price") return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
      if (sortType === "name") return sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      return 0;
    });

  const handleAddToCart = (product) => {
    addToCart(product);
    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(""), 2000);
  };

  const handleAddProduct = () => {
    setCurrentProduct(null);
    setFormData({ name: "", price: "" });
    setModalOpen(true);
  };

  const handleUpdateProduct = (product) => {
    setCurrentProduct(product);
    setFormData({ name: product.name, price: product.price });
    setModalOpen(true);
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.price) return alert("Please fill all fields");
    try {
      if (currentProduct) {
        const res = await axios.put(`http://localhost:5000/products/${currentProduct.id}`, {
          ...currentProduct,
          name: formData.name,
          price: Number(formData.price),
        });
        setProducts(products.map(p => p.id === currentProduct.id ? res.data : p));
      } else {
        const res = await axios.post("http://localhost:5000/products", {
          name: formData.name,
          price: Number(formData.price),
          img: staticImg
        });
        setProducts([...products, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", background: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>Shop Our Collection</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap", marginBottom: "20px" }}>
        <input placeholder="Search products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 1 200px" }} />
        <select onChange={e => setSortType(e.target.value)} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc" }}>
          <option value="">Sort By</option>
          <option value="price">Price</option>
          <option value="name">Name</option>
        </select>
        <select onChange={e => setSortOrder(e.target.value)} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc" }}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
        <button onClick={handleAddProduct} style={{ padding: "8px 15px", background: "#b88e2f", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>+ Add Product</button>
      </div>

      {message && (
        <div style={{ textAlign: "center", marginBottom: "20px", padding: "10px", background: "#4caf50", color: "#fff", borderRadius: "6px" }}>{message}</div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "25px" }}>
        {displayedProducts.map(p => (
          <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "10px", background: "#fff", overflow: "hidden", textAlign: "center", position: "relative", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
            <div style={{ overflow: "hidden" }}>
              <img src={p.img} alt={p.name} style={{ width: "100%", height: "200px", objectFit: "cover", transition: "transform 0.3s" }} onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={e => e.currentTarget.style.transform = "scale(1)"} />
            </div>
            <div style={{ padding: "15px" }}>
              <h3 style={{ margin: "10px 0", color: "#333" }}>{p.name}</h3>
              <p style={{ color: "#b88e2f", fontWeight: "bold" }}>Rp {p.price.toLocaleString("id-ID")}</p>
              <button onClick={() => handleAddToCart(p)} style={{ padding: "8px 15px", background: "#b88e2f", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", marginRight: "5px" }}>Add to Cart</button>
              <button onClick={() => handleUpdateProduct(p)} style={{ padding: "6px 10px", background: "#2196F3", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", marginRight: "5px" }}>Edit</button>
              <button onClick={() => handleDeleteProduct(p.id)} style={{ padding: "6px 10px", background: "#f44336", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "#fff", padding: "30px", borderRadius: "10px", width: "90%", maxWidth: "400px", position: "relative" }}>
            <h2 style={{ marginBottom: "20px", color: "#333" }}>{currentProduct ? "Update Product" : "Add Product"}</h2>
            
            <label style={{ display: "block", marginBottom: "10px", color: "#555" }}>Product Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #ccc", marginBottom: "15px" }} />

            <label style={{ display: "block", marginBottom: "10px", color: "#555" }}>Price</label>
            <input type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #ccc", marginBottom: "20px" }} />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button onClick={() => setModalOpen(false)} style={{ padding: "8px 15px", background: "#ccc", border: "none", borderRadius: "6px", cursor: "pointer" }}>Cancel</button>
              <button onClick={handleSave} style={{ padding: "8px 15px", background: "#b88e2f", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
