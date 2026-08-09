const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createFoundItem,
  getAllFoundItems,
  getFoundItemById,
  getMyFoundItems,
} = require("../controllers/foundItemController");
const upload = require("../middleware/uploadMiddleware");

router.post("/", protect, upload.single("image"), createFoundItem);

router.get("/", getAllFoundItems);

router.get("/my-reports", protect, getMyFoundItems);

router.get("/:id", getFoundItemById);

module.exports = router;
