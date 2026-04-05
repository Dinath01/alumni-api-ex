const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  createMyProfile,
  getMyProfile,
  updateMyProfile,
} = require("../controllers/profileController");

router.post("/", authMiddleware, createMyProfile);
router.get("/me", authMiddleware, getMyProfile);
router.put("/me", authMiddleware, updateMyProfile);

module.exports = router;