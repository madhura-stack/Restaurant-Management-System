const User = require("../models/User");

// GET profile
const getUserProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

// UPDATE profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.name = req.body.name;
    user.email = req.body.email;
    user.phone = req.body.phone;

    // ✅ Save image filename if uploaded
    if (req.file) {
      user.profileImage = req.file.path;
    }

    await user.save();

    res.json({ user }); // ✅ Send updated user back
  } catch (error) {
    res.status(500).json({ message: "Error updating profile" });
  }
};


module.exports = {
  getUserProfile,
  updateProfile
};
