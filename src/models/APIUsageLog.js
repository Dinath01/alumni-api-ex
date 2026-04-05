const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const APIUsageLog = sequelize.define("APIUsageLog", {
  endpoint: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  clientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  timestamps: true,
});
module.exports = APIUsageLog;