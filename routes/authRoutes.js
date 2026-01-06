const express = require("express");
const jwt = require("jsonwebtoken");
const users = require("../data/users");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email & password required" });

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id }, "secret123", { expiresIn: "1d" });
  res.json({ token });
});

module.exports = router;