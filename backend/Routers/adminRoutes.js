const express = require("express");
const router = express.Router();
const { getDashboardStats } = require("../Controllers/adminController");
const { protect, admin } = require("../Middlewares/authMiddleware");

router.route("/dashboard").get(protect, admin, getDashboardStats);

module.exports = router;
