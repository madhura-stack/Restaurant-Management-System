const Menu = require("../models/Menu");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
/**
 * =========================================
 * GET ALL MENU ITEMS
 * =========================================
 */
const getAllMenuItems = async (req, res) => {
  try {
    const { category } = req.query;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    const items = await Menu.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });

  } catch (error) {
    console.error("GET MENU ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menu items",
    });
  }
};


/**
 * =========================================
 * ADD NEW MENU ITEM (Admin) WITH IMAGE
 * =========================================
 */
const addMenuItem = async (req, res) => {
  try {
    const { name, price, category, description } = req.body;

    let imageUrl = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "restaurant_foods",
      });

      imageUrl = result.secure_url;

      // delete local temp file after upload
      fs.unlinkSync(req.file.path);
    }

    const newItem = new Menu({
      name,
      price,
      category,
      description,
      image: imageUrl,
    });

    await newItem.save();

    res.json({ success: true, item: newItem });

  } catch (error) {
    console.error("Add menu error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * =========================================
 * UPDATE MENU ITEM (Toggle Availability)
 * =========================================
 */
const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedItem = await Menu.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu item updated successfully",
      data: updatedItem,
    });

  } catch (error) {
    console.error("UPDATE MENU ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update menu item",
    });
  }
};


module.exports = {
  getAllMenuItems,
  addMenuItem,
  updateMenuItem,   // ✅ FIXED: Now exported
};
