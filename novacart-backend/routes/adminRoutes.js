const express = require("express");
const { getDashboardStats } = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", protect, authorizeAdmin, getDashboardStats);

module.exports = router;
