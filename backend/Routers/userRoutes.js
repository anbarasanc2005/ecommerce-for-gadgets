const express = require("express");
const router = express.Router();
const { getUsers, getUserById, updateUserProfile, updateUser, deleteUser, getCart, updateCart } = require("../Controllers/userController");
const { protect, admin } = require("../Middlewares/authMiddleware");

router.route("/profile").put(protect, updateUserProfile);
router.route("/cart").get(protect, getCart).put(protect, updateCart);
router.route("/").get(protect, admin, getUsers);
router.route("/:id").get(protect, admin, getUserById).put(protect, admin, updateUser).delete(protect, admin, deleteUser);

module.exports = router;
