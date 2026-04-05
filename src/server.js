require("dotenv").config();

const app = require("./app");
const { sequelize } = require("./models");
const startScheduler = require("./services/schedulerService");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.sync({ force: true });
    console.log("Database synced successfully.");

    startScheduler();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error);
  }
}

startServer();