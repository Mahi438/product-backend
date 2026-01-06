const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// In-memory products
let products = [
  { id: 1, title: "Product 1", price: 100, description: "Description 1" },
  { id: 2, title: "Product 2", price: 200, description: "Description 2" }
];

// JWT middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token missing" });

  try {
    jwt.verify(token, "secret123");
    next();
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
};

// CRUD Routes
router.get("/", authMiddleware, (req, res) => res.json(products));

router.post("/", authMiddleware, (req, res) => {
  const { title, price, description } = req.body;
  const newProduct = { id: Date.now(), title, price, description };
  products.push(newProduct);
  res.json(newProduct);
});

router.put("/:id", authMiddleware, (req, res) => {
  const { id } = req.params;
  const { title, price, description } = req.body;
  const index = products.findIndex(p => p.id == id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products[index] = { id: Number(id), title, price, description };
  res.json(products[index]);
});

router.delete("/:id", authMiddleware, (req, res) => {
  const { id } = req.params;
  const index = products.findIndex(p => p.id == id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  res.json({ message: "Product deleted" });
});

module.exports = router;