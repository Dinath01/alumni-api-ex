const express = require("express");
const router = express.Router();

const apiClientAuth = require("../middleware/apiClientMiddleware");
const { getFeaturedToday } = require("../controllers/publicApiController");

router.get("/featured-today", apiClientAuth, getFeaturedToday);

module.exports = router;