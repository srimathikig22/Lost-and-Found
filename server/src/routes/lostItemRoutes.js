const express = require("express");
const router = express.Router();

const {
  createLostItem,
  getAllLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
  getMyLostItems,
} = require("../controllers/lostItemController");

const protect = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

router.post("/", protect, upload.single("image"), createLostItem);
router.get("/", getAllLostItems);

router.get("/my-reports", protect, getMyLostItems);
router.get("/:id", getLostItemById);
router.put("/:id", protect, updateLostItem);

router.delete("/:id", protect, deleteLostItem);
module.exports = router;
