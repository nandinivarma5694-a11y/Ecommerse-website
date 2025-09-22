
import React from "react";

export default function CartPage({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  return (
    <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 16px" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, border: "1px solid #ddd", borderRadius: 6 }}>
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: Rp {(item.price * (item.quantity || 1)).toLocaleString("id-ID")}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ padding: "4px 8px", background: "#ff4d4f", color: "#fff", border: "none", borderRadius: 4 }}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 20 }}>Total: Rp {total.toLocaleString("id-ID")}</h3>
        </>
      )}
    </div>
  );
}
