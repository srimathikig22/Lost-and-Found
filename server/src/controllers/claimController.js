const Claim = require("../models/Claim");
const FoundItem = require("../models/FoundItem");
const LostItem = require("../models/LostItem");

// Create Claim
const createClaim = async (req, res) => {
  try {
    const { lostItem, foundItem, message } = req.body;

    const claim = await Claim.create({
      lostItem,
      foundItem,
      message,
      claimant: req.user.id,
    });

    // Mark the found item as having a pending claim
    await FoundItem.findByIdAndUpdate(foundItem, {
      status: "claim_pending",
    });

    res.status(201).json({
      success: true,
      message: "Claim submitted successfully",
      claim,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Claims (admin-style, sees everything)
const getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("claimant", "name email")
      .populate("lostItem")
      .populate("foundItem");

    res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get MY Claims (claims I submitted as the claimant)
const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimant: req.user.id })
      .populate("lostItem")
      .populate({
        path: "foundItem",
        populate: { path: "user", select: "name email" },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Approve/Reject a Claim (only the reporter of the found item can do this)
const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const claim = await Claim.findById(req.params.id).populate("foundItem");

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    // Security check: only the reporter of the found item can approve/reject
    if (claim.foundItem.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this claim",
      });
    }

    claim.status = status;

    await claim.save();

    // Sync the FoundItem and LostItem status based on the claim decision
    if (status === "approved") {
      await FoundItem.findByIdAndUpdate(claim.foundItem._id, {
        status: "claimed",
      });
      await LostItem.findByIdAndUpdate(claim.lostItem, {
        status: "found",
      });
    } else if (status === "rejected") {
      await FoundItem.findByIdAndUpdate(claim.foundItem._id, {
        status: "found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Claim ${status} successfully`,
      claim,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get claims submitted ON items I found (so I can review and approve/reject)
const getClaimsOnMyItems = async (req, res) => {
  try {
    // Step 1: find all found items reported by me
    const myFoundItems = await FoundItem.find({ user: req.user.id }).select(
      "_id",
    );

    const myFoundItemIds = myFoundItems.map((item) => item._id);

    // Step 2: find claims where foundItem is one of mine
    const claims = await Claim.find({ foundItem: { $in: myFoundItemIds } })
      .populate("foundItem", "title image location category")
      .populate("lostItem", "title location")
      .populate("claimant", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createClaim,
  getAllClaims,
  getMyClaims,
  getClaimsOnMyItems,
  updateClaimStatus,
};
