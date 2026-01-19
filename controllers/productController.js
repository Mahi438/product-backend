const Product = require("../models/Product");

// GET all products (user-specific)
exports.getProducts = async (req, res) => {
  const products = await Product.find({ userId: req.user.id });
  res.json(products);
};

// GET single product
exports.getProduct = async (req, res) => {
  const product = await Product.findOne({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
};

// CREATE product
exports.createProduct = async (req, res) => {
  const product = await Product.create({
    name: req.body.name,
    price: req.body.price,
    userId: req.user.id
  });

  res.status(201).json(product);
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  const product = await Product.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json({ message: "Deleted successfully" });
};