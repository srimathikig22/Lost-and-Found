const LostItem = require("../models/LostItem");

// Create Lost Item
const createLostItem = async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    const image = req.file ? req.file.filename : "";
    const lostItem = await LostItem.create({
      title,
      description,
      category,
      location,
      image,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Lost Item Reported Successfully",
      lostItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Lost Items + Search + Filter
const getAllLostItems = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    let query = {
      isDeleted: false,
    };

    // Search by title or description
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

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by location
    if (location) {
      query.location = {
        $regex: location,
        $options: "i",
      };
    }

    const items = await LostItem.find(query).populate("user", "name email");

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
// Get Single Lost Item
const getLostItemById = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id).populate(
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

// Update Lost Item
const updateLostItem = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const updatedItem = await LostItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      updatedItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteLostItem = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    item.isDeleted = true;

    await item.save();

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyLostItems = async (req, res) => {
  try {
    const items = await LostItem.find({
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
  createLostItem,
  getAllLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
  getMyLostItems,
};
