import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ShopPage from "./components/Shop";
import CartPage from "./components/CartPage";
import About from "./components/About";
import Hero from "./components/Hero";
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import Inspiration from './components/Inspiration';
import PopularFurniture from './components/PopularFurniture';
import Footer from "./components/Footer";
import ProductList from './components/ProductList'

const Home = () => (
  <>
    <Hero />
    <CategoryGrid />
    <ProductGrid />
    <Inspiration />
    <PopularFurniture />
  </>
);

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(prev =>
        prev.map(item =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        )
      );
    } else {
      setCart(prev => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <>
      <Navbar cart={cart} removeFromCart={removeFromCart} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="/about" element={<About />} />
        <Route path='/home' element={<Home />}/>
        <Route path='/contact' element={<ProductList />}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
