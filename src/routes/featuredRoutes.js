const express = require("express");
const router = express.Router();

const {
  selectWinner,
  getToday,
} = require("../controllers/featuredController");

router.post("/select", selectWinner);
router.get("/today", getToday);

module.exports = router;