const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  placeMyBid,
  getMyBidStatus,
} = require("../controllers/bidController");

router.post("/", authMiddleware, placeMyBid);
router.get("/status", authMiddleware, getMyBidStatus);

module.exports = router;