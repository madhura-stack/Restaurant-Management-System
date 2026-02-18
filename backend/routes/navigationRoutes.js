const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getNavigation } = require("../controllers/navigationController");

router.get("/", authMiddleware, getNavigation);

module.exports = router;
