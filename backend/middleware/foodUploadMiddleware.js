const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "restaurant_foods",
    allowed_formats: ["jpg", "png", "jpeg"],
    transformation: [
      { width: 500, height: 500, crop: "fill" }
    ],
  },
});

const uploadFood = multer({ storage });

module.exports = uploadFood;
