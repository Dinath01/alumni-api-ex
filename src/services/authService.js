const bcrypt = require("bcryptjs");
const { User } = require("../models");
const generateToken = require("../utils/generateToken");
const generateSecureToken = require("../utils/secureToken");

async function registerUser(email, password) {
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) return null;

  const hashedPassword = await bcrypt.hash(password, 10);

  const verificationToken = generateSecureToken();
  const verificationTokenExpiresAt = new Date(Date.now() + 30 * 60 * 1000);

  const user = await User.create({
    email,
    passwordHash: hashedPassword,
    isVerified: false,
    verificationToken,
    verificationTokenExpiresAt,
  });

  console.log(`[VERIFY EMAIL] Email: ${user.email}`);
  console.log(`[VERIFY EMAIL] Token: ${verificationToken}`);
  console.log(`[VERIFY EMAIL] Expires At: ${verificationTokenExpiresAt}`);
  console.log("-".repeat(50));

  return user;
}

async function loginUser(email, password) {
  const user = await User.findOne({ where: { email } });

  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) return null;

  if (!user.isVerified) return "unverified";

  const token = generateToken({
    id: user.id,
    email: user.email,
  });

  return token;
}

async function verifyEmailToken(token) {
  const user = await User.findOne({ where: { verificationToken: token } });

  if (!user) return null;

  if (
    !user.verificationTokenExpiresAt ||
    user.verificationTokenExpiresAt < new Date()
  ) {
    return "expired";
  }

  user.isVerified = true;
  user.verificationToken = null;
  user.verificationTokenExpiresAt = null;

  await user.save();

  return user;
}

async function requestPasswordReset(email) {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    return null;
  }

  const resetToken = generateSecureToken();
  const resetTokenExpiresAt = new Date(Date.now() + 30 * 60 * 1000);

  user.resetToken = resetToken;
  user.resetTokenExpiresAt = resetTokenExpiresAt;

  await user.save();

  console.log(`[PASSWORD RESET] Email: ${user.email}`);
  console.log(`[PASSWORD RESET] Token: ${resetToken}`);
  console.log(`[PASSWORD RESET] Expires At: ${resetTokenExpiresAt}`);
  console.log("-".repeat(50));

  return resetToken;
}

async function resetPassword(token, newPassword) {
  const user = await User.findOne({ where: { resetToken: token } });

  if (!user) return null;

  if (
    !user.resetTokenExpiresAt ||
    user.resetTokenExpiresAt < new Date()
  ) {
    return "expired";
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.passwordHash = hashedPassword;
  user.resetToken = null;
  user.resetTokenExpiresAt = null;

  await user.save();

  return user;
}

module.exports = {
  registerUser,
  loginUser,
  verifyEmailToken,
  requestPasswordReset,
  resetPassword,
};