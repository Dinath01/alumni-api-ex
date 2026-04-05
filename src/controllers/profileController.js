const {
  createProfile,
  getProfileByUserId,
  updateProfile,
} = require("../services/profileService");

async function createMyProfile(req, res) {
  const profile = await createProfile(req.user.id, req.body);

  if (!profile) {
    return res.status(400).json({ message: "Profile already exists" });
  }

  res.status(201).json(profile);
}

async function getMyProfile(req, res) {
  const profile = await getProfileByUserId(req.user.id);

  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }

  res.json(profile);
}

async function updateMyProfile(req, res) {
  const profile = await updateProfile(req.user.id, req.body);

  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }

  res.json(profile);
}

module.exports = {
  createMyProfile,
  getMyProfile,
  updateMyProfile,
};