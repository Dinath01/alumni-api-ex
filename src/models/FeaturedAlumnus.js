const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const FeaturedAlumnus = sequelize.define("FeaturedAlumnus", {
  winningBid: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  featureDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    unique: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = FeaturedAlumnus;