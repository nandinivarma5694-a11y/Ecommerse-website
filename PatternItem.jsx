import React from "react";

export default function PatternItem({ color, size }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        margin: 5,
        display: "inline-block",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
        transition: "transform 0.3s",
      }}
    />
  );
}
