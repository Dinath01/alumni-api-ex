const {
  createClient,
  revokeClient,
  getAllLogs,
  getLogsByClient,
} = require("../services/apiClientService");

async function createApiClient(req, res) {
  const { clientName } = req.body;

  const client = await createClient(clientName);

  if (!client) {
    return res.status(400).json({ message: "Client name already exists" });
  }

  res.status(201).json(client);
}

async function revokeApiClient(req, res) {
  const { id } = req.params;

  const client = await revokeClient(id);

  if (!client) {
    return res.status(404).json({ message: "Client not found" });
  }

  res.json({ message: "Client revoked successfully" });
}

async function getUsageLogs(req, res) {
  const logs = await getAllLogs();
  res.json(logs);
}

async function getClientLogs(req, res) {
  const { id } = req.params;

  const logs = await getLogsByClient(id);

  res.json(logs);
}

module.exports = {
  createApiClient,
  revokeApiClient,
  getUsageLogs,
  getClientLogs,
};