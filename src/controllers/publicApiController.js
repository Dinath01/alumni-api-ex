const { getTodayFeatured } = require("../services/featuredService");

async function getFeaturedToday(req, res) {
  const featured = await getTodayFeatured();

  if (!featured) {
    return res.status(404).json({
      message: "No featured alumnus for today",
    });
  }

  res.json(featured);
}

module.exports = {
  getFeaturedToday,
};