import React from "react";
import PatternItem from "./PatternItem";

export default function PatternGrid() {
  const rows = 5;
  const cols = 8;

  const colors = ["#FF6B6B", "#4ECDC4", "#556270", "#C7F464", "#FFCC5C"];

  let items = [];
  for (let i = 0; i < rows * cols; i++) {
    const color = colors[i % colors.length]; // Cycle colors
    items.push(<PatternItem key={i} color={color} size={60} />);
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        width: cols * 70, 
        margin: "50px auto",
        justifyContent: "center",
      }}
    >
      {items}
    </div>
  );
}
