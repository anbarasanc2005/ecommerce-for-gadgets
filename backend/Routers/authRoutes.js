const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require("../Controllers/authController");
const { protect } = require("../Middlewares/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);

module.exports = router;