const express = require("express");
const router = express.Router();
const { addOrderItems, getOrderById, updateOrderToPaid, updateOrderStatus, getMyOrders, getOrders, updateOrderAdmin, deleteOrder } = require("../Controllers/orderController");
const { protect, admin } = require("../Middlewares/authMiddleware");

router.route("/").post(protect, addOrderItems).get(protect, admin, getOrders);
router.route("/myorders").get(protect, getMyOrders);
router.route("/:id").get(protect, getOrderById).delete(protect, admin, deleteOrder);
router.route("/:id/admin").put(protect, admin, updateOrderAdmin);
router.route("/:id/pay").put(protect, updateOrderToPaid);
router.route("/:id/status").put(protect, admin, updateOrderStatus);

module.exports = router;
