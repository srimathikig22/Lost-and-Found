const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createClaim,
  getAllClaims,
  getMyClaims,
  getClaimsOnMyItems,
  updateClaimStatus,
} = require("../controllers/claimController");

router.post("/", protect, createClaim);

router.get("/", protect, getAllClaims);

router.get("/my-claims", protect, getMyClaims);

router.get("/on-my-items", protect, getClaimsOnMyItems);

router.put("/:id/status", protect, updateClaimStatus);

module.exports = router;
