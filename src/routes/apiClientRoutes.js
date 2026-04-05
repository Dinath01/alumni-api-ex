const express = require("express");
const router = express.Router();

const {
  createApiClient,
  revokeApiClient,
  getUsageLogs,
  getClientLogs,
} = require("../controllers/apiClientController");

router.post("/", createApiClient);
router.post("/:id/revoke", revokeApiClient);
router.get("/usage-logs", getUsageLogs);
router.get("/:id/usage-logs", getClientLogs);

module.exports = router;