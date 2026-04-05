const { Bid, FeaturedAlumnus } = require("../models");
const { Op } = require("sequelize");

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function getMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return {
    start: start.toISOString().split("T")[0],
    end: end.toISOString().split("T")[0],
  };
}

async function selectDailyWinner() {
  const today = getTodayDate();

  // Check if already selected today
  const existing = await FeaturedAlumnus.findOne({
    where: { featureDate: today },
  });

  if (existing) {
    return "already_selected";
  }

  // Get highest bid
  const highestBid = await Bid.findOne({
    order: [["amount", "DESC"]],
  });

  if (!highestBid) {
    return null;
  }

  const { start, end } = getMonthRange();

  // Count wins this month
  const monthlyWins = await FeaturedAlumnus.count({
    where: {
      userId: highestBid.userId,
      featureDate: {
        [Op.between]: [start, end],
      },
    },
  });

  if (monthlyWins >= 3) {
    return "limit_reached";
  }

  const featured = await FeaturedAlumnus.create({
    userId: highestBid.userId,
    winningBid: highestBid.amount,
    featureDate: today,
  });

  return featured;
}

async function getTodayFeatured() {
  const today = getTodayDate();

  return await FeaturedAlumnus.findOne({
    where: { featureDate: today },
  });
}

module.exports = {
  selectDailyWinner,
  getTodayFeatured,
};