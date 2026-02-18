const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const multer = require("multer");

const {
  getAllMenuItems,
  addMenuItem,
  updateMenuItem
} = require("../controllers/menuController");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "temp/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
// Public
router.get("/", getAllMenuItems);

// Admin (later we’ll protect this)


router.post( "/",
  upload.single("image"),
  addMenuItem
);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateMenuItem
);


module.exports = router;
