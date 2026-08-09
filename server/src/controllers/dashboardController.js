const User = require("../models/User");
const LostItem = require("../models/LostItem");
const FoundItem = require("../models/FoundItem");
const Claim = require("../models/Claim");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalLostItems = await LostItem.countDocuments({
      isDeleted: false,
    });

    const totalFoundItems = await FoundItem.countDocuments({
      isDeleted: false,
    });

    const totalClaims = await Claim.countDocuments();

    const approvedClaims = await Claim.countDocuments({
      status: "approved",
    });

    const rejectedClaims = await Claim.countDocuments({
      status: "rejected",
    });

    const pendingClaims = await Claim.countDocuments({
      status: "pending",
    });

    res.status(200).json({
      success: true,
      totalUsers,
      totalLostItems,
      totalFoundItems,
      totalClaims,
      approvedClaims,
      rejectedClaims,
      pendingClaims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
