const { Profile } = require("../models");

async function createProfile(userId, profileData) {
  const existingProfile = await Profile.findOne({ where: { userId } });

  if (existingProfile) {
    return null;
  }

  const profile = await Profile.create({
    userId,
    fullName: profileData.fullName,
    bio: profileData.bio || null,
    linkedinUrl: profileData.linkedinUrl || null,
    profileImage: profileData.profileImage || null,
  });

  return profile;
}

async function getProfileByUserId(userId) {
  return await Profile.findOne({ where: { userId } });
}

async function updateProfile(userId, updateData) {
  const profile = await Profile.findOne({ where: { userId } });

  if (!profile) {
    return null;
  }

  await profile.update({
    fullName: updateData.fullName ?? profile.fullName,
    bio: updateData.bio ?? profile.bio,
    linkedinUrl: updateData.linkedinUrl ?? profile.linkedinUrl,
    profileImage: updateData.profileImage ?? profile.profileImage,
  });

  return profile;
}

module.exports = {
  createProfile,
  getProfileByUserId,
  updateProfile,
};