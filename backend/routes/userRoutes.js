const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const upload = require("../middleware/uploadMiddleware");

// 🔹 Get Logged-in User
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json({ user });
  } catch {
    res.status(500).json({ message: "Failed to fetch user" });
  }
});

// 🔹 Update Profile (WITH IMAGE UPLOAD ✅)

router.put(
  "/update-profile",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      console.log("BODY:", req.body);
      console.log("FILE:", req.file);

      if (!req.file) {
        return res.status(400).json({ message: "No file received" });
      }

      const updateData = {
        ...req.body,
        profileImage: req.file.path, // Cloudinary URL
      };

      const user = await User.findByIdAndUpdate(
        req.user.id,
        updateData,
        { new: true }
      ).select("-password");

      res.json({ success: true, user });

    } catch (err) {
      console.error(JSON.stringify(error, null, 2));
      res.status(500).json({ error: error.message });
    }
  }
);

// 🔹 Change Password
router.put("/change-password", authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect current password" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.json({ success: true });
  } catch {
    res.status(500).json({ message: "Password update failed" });
  }
});

// 🔹 Delete Account
router.delete("/delete-account", authMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});
const cloudinary = require("../config/cloudinary");

router.get("/test-cloudinary", async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(
      "https://res.cloudinary.com/demo/image/upload/sample.jpg"
    );

    res.json(result);
  } catch (err) {
    console.error("Cloudinary Test Error:");
    console.dir(err, { depth: null });
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
