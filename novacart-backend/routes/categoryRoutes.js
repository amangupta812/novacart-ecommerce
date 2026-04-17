const express = require("express");
const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");
const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

// Public routes
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// Admin routes
router.post("/", protect, authorizeAdmin, createCategory);
router.put("/:id", protect, authorizeAdmin, updateCategory);
router.delete("/:id", protect, authorizeAdmin, deleteCategory);

module.exports = router;
