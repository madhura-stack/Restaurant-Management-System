const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

// Place order
router.post("/", authMiddleware, placeOrder);

// Get logged-in user's orders
router.get("/my", authMiddleware, getMyOrders);

// Get all orders (ADMIN / STAFF)
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin","staff"),
  getAllOrders
);

// Update order status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  updateOrderStatus
);

module.exports = router;
