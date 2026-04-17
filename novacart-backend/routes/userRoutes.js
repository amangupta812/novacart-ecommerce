const express = require("express");
const { getAllUsers, deleteUser, getUserProfile, updateUserProfile } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.get("/", protect, authorizeAdmin, getAllUsers);
router.delete("/:id", protect, authorizeAdmin, deleteUser);

module.exports = router;
