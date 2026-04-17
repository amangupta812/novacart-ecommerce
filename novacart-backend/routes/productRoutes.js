const express = require("express");
const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

// Public
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin Only
router.post("/", protect, authorizeAdmin, createProduct);
router.put("/:id", protect, authorizeAdmin, updateProduct);
router.delete("/:id", protect, authorizeAdmin, deleteProduct);

module.exports = router;
