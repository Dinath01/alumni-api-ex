const { Bid } = require("../models");

async function placeBid(userId, amount) {
  const existingBid = await Bid.findOne({ where: { userId } });

  if (existingBid) {
    if (parseFloat(amount) <= parseFloat(existingBid.amount)) {
      return null;
    }

    existingBid.amount = amount;
    await existingBid.save();
    return existingBid;
  }

  const bid = await Bid.create({
    userId,
    amount,
  });

  return bid;
}

async function getBidStatus(userId) {
  const userBid = await Bid.findOne({ where: { userId } });

  if (!userBid) {
    return null;
  }

  const highestBid = await Bid.findOne({
    order: [["amount", "DESC"]],
  });

  if (!highestBid) {
    return null;
  }

  return userBid.id === highestBid.id ? "winning" : "losing";
}

module.exports = {
  placeBid,
  getBidStatus,
};