const {
  selectDailyWinner,
  getTodayFeatured,
} = require("../services/featuredService");

async function selectWinner(req, res) {
  const result = await selectDailyWinner();

  if (result === "already_selected") {
    return res.status(400).json({
      message: "Winner already selected for today",
    });
  }

  if (result === "limit_reached") {
    return res.status(400).json({
      message: "User has reached monthly win limit",
    });
  }

  if (!result) {
    return res.status(404).json({
      message: "No bids available",
    });
  }

  res.json({
    message: "Winner selected successfully",
    data: result,
  });
}

async function getToday(req, res) {
  const featured = await getTodayFeatured();

  if (!featured) {
    return res.status(404).json({
      message: "No featured alumnus for today",
    });
  }

  res.json(featured);
}

module.exports = {
  selectWinner,
  getToday,
};