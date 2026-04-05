const cron = require("node-cron");
const { selectDailyWinner } = require("./featuredService");

function startScheduler() {
  console.log("Scheduler initialized.");

  // Runs every day at midnight
  cron.schedule("* * * * *", async () => {
    console.log("Running daily winner selection...");

    try {
      const result = await selectDailyWinner();

      if (!result) {
        console.log("No bids available.");
      } else if (result === "already_selected") {
        console.log("Winner already selected for today.");
      } else if (result === "limit_reached") {
        console.log("Monthly win limit reached for highest bidder.");
      } else {
        console.log("Winner selected successfully:", result.userId);
      }
    } catch (error) {
      console.error("Scheduler error:", error.message);
    }
  });
}

module.exports = startScheduler;