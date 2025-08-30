const express = require("express");
const cors = require("cors");
const products = require("./data");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id == req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
