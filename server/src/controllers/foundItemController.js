const FoundItem = require("../models/FoundItem");

// Create Found Item
const createFoundItem = async (req, res) => {
  try {
    const { title, description, category, location, claimProcess, dateFound } =
      req.body;
    const image = req.file ? req.file.filename : "";
    const item = await FoundItem.create({
      title,
      description,
      category,
      location,
      claimProcess,
      dateFound,
      image,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Found Item Added Successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Found Items
const getAllFoundItems = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    let query = {
      isDeleted: false,
    };

    if (search) {
      query.$or = [
        {
          title: { $regex: search, $options: "i" },
        },
        {
          description: { $regex: search, $options: "i" },
        },
      ];
    }

    if (category) {
      query.category = category;
    }

    if (location) {
      query.location = {
        $regex: location,
        $options: "i",
      };
    }

    const items = await FoundItem.find(query).populate("user", "name email");

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Found Item
const getFoundItemById = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get My Found Items
const getMyFoundItems = async (req, res) => {
  try {
    const items = await FoundItem.find({
      user: req.user.id,
      isDeleted: false,
    });

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createFoundItem,
  getAllFoundItems,
  getFoundItemById,
  getMyFoundItems,
};
