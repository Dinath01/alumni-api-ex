const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Bid = sequelize.define("Bid", {
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  isWinner: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = Bid;