const sequelize = require("../config/db");

const User = require("./User");
const Profile = require("./Profile");
const Bid = require("./Bid");
const FeaturedAlumnus = require("./FeaturedAlumnus");
const APIClient = require("./APIClient");
const APIUsageLog = require("./APIUsageLog");

User.hasOne(Profile, { foreignKey: "userId", as: "profile", onDelete: "CASCADE" });
Profile.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Bid, { foreignKey: "userId", as: "bids", onDelete: "CASCADE" });
Bid.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(FeaturedAlumnus, { foreignKey: "userId", as: "featuredDays", onDelete: "CASCADE" });
FeaturedAlumnus.belongsTo(User, { foreignKey: "userId", as: "user" });

APIClient.hasMany(APIUsageLog, { foreignKey: "clientId", as: "usageLogs", onDelete: "CASCADE" });
APIUsageLog.belongsTo(APIClient, { foreignKey: "clientId", as: "client" });

module.exports = {
  sequelize,
  User,
  Profile,
  Bid,
  FeaturedAlumnus,
  APIClient,
  APIUsageLog,
};