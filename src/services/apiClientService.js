const { APIClient, APIUsageLog } = require("../models");
const crypto = require("crypto");

function generateApiToken() {
  return crypto.randomBytes(32).toString("hex");
}

async function createClient(clientName) {
  const existing = await APIClient.findOne({ where: { clientName } });

  if (existing) return null;

  const token = generateApiToken();

  const client = await APIClient.create({
    clientName,
    token,
  });

  return client;
}

async function revokeClient(clientId) {
  const client = await APIClient.findByPk(clientId);

  if (!client) return null;

  client.isActive = false;
  await client.save();

  return client;
}

async function getClientByToken(token) {
  return await APIClient.findOne({
    where: {
      token,
      isActive: true,
    },
  });
}

async function logUsage(clientId, endpoint) {
  await APIUsageLog.create({
    clientId,
    endpoint,
  });
}

async function getAllLogs() {
  return await APIUsageLog.findAll();
}

async function getLogsByClient(clientId) {
  return await APIUsageLog.findAll({
    where: { clientId },
  });
}

module.exports = {
  createClient,
  revokeClient,
  getClientByToken,
  logUsage,
  getAllLogs,
  getLogsByClient,
};