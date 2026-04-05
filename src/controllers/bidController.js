const { placeBid, getBidStatus } = require("../services/bidService");

async function placeMyBid(req, res) {
  const { amount } = req.body;

  if (!amount || parseFloat(amount) <= 0) {
    return res.status(400).json({ message: "Bid amount must be greater than 0" });
  }

  const bid = await placeBid(req.user.id, amount);

  if (!bid) {
    return res.status(400).json({
      message: "Bid must be higher than your current bid",
    });
  }

  res.status(201).json({
    message: "Bid placed successfully",
  });
}

async function getMyBidStatus(req, res) {
  const status = await getBidStatus(req.user.id);

  if (!status) {
    return res.status(404).json({ message: "No bid found" });
  }

  res.json({ status });
}

module.exports = {
  placeMyBid,
  getMyBidStatus,
};