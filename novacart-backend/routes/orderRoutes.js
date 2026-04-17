const express = require("express");
const {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    getAdminStats,
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

// User Routes
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);

// Admin Routes
router.get("/stats", protect, authorizeAdmin, getAdminStats);
router.get("/", protect, authorizeAdmin, getAllOrders);
router.put("/:id", protect, authorizeAdmin, updateOrderStatus);

module.exports = router;
