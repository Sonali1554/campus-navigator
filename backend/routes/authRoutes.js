const express = require("express");
const router = express.Router();

// ⚠️ Simple admin credentials (later can move to DB / env)
const ADMIN_EMAIL = "admin@vitbhopal.ac.in";
const ADMIN_PASSWORD = "admin123";

// ✅ LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

module.exports = router;
