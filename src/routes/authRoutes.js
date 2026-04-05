const express = require("express");
const router = express.Router();

const {
  register,
  login,
  verifyEmail,
  requestReset,
  confirmReset,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", verifyEmail);
router.post("/request-password-reset", requestReset);
router.post("/reset-password", confirmReset);

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    id: req.user.id,
    email: req.user.email,
    isVerified: req.user.isVerified,
  });
});

module.exports = router;