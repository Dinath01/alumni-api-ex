const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const APIClient = sequelize.define("APIClient", {
  clientName: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
});

module.exports = APIClient;