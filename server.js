import express from "express";
import cors from "cors";
import { Low, JSONFile } from "lowdb";
import { nanoid } from "nanoid";

const app = express();
app.use(cors());
app.use(express.json());

const adapter = new JSONFile("db.json");
const db = new Low(adapter);

await db.read();
db.data = db.data || { products: [] };

app.get("/products", async (req, res) => {
  await db.read();
  res.json(db.data.products);
});

app.post("/products", async (req, res) => {
  const newProduct = { id: nanoid(), ...req.body };
  db.data.products.push(newProduct);
  await db.write();
  res.json(newProduct);
});

app.put("/products/:id", async (req, res) => {
  const { id } = req.params;
  const index = db.data.products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });
  db.data.products[index] = { ...db.data.products[index], ...req.body };
  await db.write();
  res.json(db.data.products[index]);
});

app.delete("/products/:id", async (req, res) => {
  const { id } = req.params;
  db.data.products = db.data.products.filter(p => p.id !== id);
  await db.write();
  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
