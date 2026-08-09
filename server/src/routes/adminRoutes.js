const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware"); // adjust filename if different

const {
  getDashboardStats,
  getAllUsers,
  deleteUser,
  getAllLostItemsAdmin,
  getAllFoundItemsAdmin,
  deleteLostItemAdmin,
  deleteFoundItemAdmin,
} = require("../controllers/adminController");

router.get("/stats", protect, adminOnly, getDashboardStats);

router.get("/users", protect, adminOnly, getAllUsers);
router.delete("/users/:id", protect, adminOnly, deleteUser);

router.get("/lost-items", protect, adminOnly, getAllLostItemsAdmin);
router.delete("/lost-items/:id", protect, adminOnly, deleteLostItemAdmin);

router.get("/found-items", protect, adminOnly, getAllFoundItemsAdmin);
router.delete("/found-items/:id", protect, adminOnly, deleteFoundItemAdmin);

module.exports = router;
