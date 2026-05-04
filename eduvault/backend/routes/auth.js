const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");

// Verify Firebase token and return user info
router.get("/me", authenticate, async (req, res) => {
  try {
    res.json({
      uid: req.user.uid,
      email: req.user.email,
      name: req.user.name,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check for auth
router.post("/verify", authenticate, (req, res) => {
  res.json({ valid: true, user: req.user });
});

module.exports = router;
