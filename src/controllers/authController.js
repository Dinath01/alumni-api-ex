const {
  registerUser,
  loginUser,
  verifyEmailToken,
  requestPasswordReset,
  resetPassword,
} = require("../services/authService");

async function register(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const user = await registerUser(email, password);

  if (!user) {
    return res.status(400).json({ message: "Email already exists" });
  }

  res.status(201).json({
    id: user.id,
    email: user.email,
    isVerified: user.isVerified,
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const result = await loginUser(email, password);

  if (result === "unverified") {
    return res.status(403).json({ message: "Please verify email first" });
  }

  if (!result) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    token: result,
  });
}

async function verifyEmail(req, res) {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ message: "Verification token is required" });
  }

  const result = await verifyEmailToken(token);

  if (!result) {
    return res.status(404).json({ message: "Invalid verification token" });
  }

  if (result === "expired") {
    return res.status(400).json({ message: "Verification token expired" });
  }

  res.json({ message: "Email verified successfully" });
}

async function requestReset(req, res) {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  await requestPasswordReset(email);

  res.json({
    message: "If the account exists, a password reset token has been generated",
  });
}

async function confirmReset(req, res) {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res.status(400).json({
      message: "Token and newPassword are required",
    });
  }

  const result = await resetPassword(token, newPassword);

  if (!result) {
    return res.status(404).json({ message: "Invalid reset token" });
  }

  if (result === "expired") {
    return res.status(400).json({ message: "Reset token expired" });
  }

  res.json({ message: "Password reset successfully" });
}

module.exports = {
  register,
  login,
  verifyEmail,
  requestReset,
  confirmReset,
};