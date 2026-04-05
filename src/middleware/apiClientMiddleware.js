const { getClientByToken, logUsage } = require("../services/apiClientService");

async function apiClientAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "API token required" });
  }

  const token = authHeader.split(" ")[1];

  const client = await getClientByToken(token);

  if (!client) {
    return res.status(401).json({ message: "Invalid or revoked API token" });
  }

  req.client = client;

  // log usage
  await logUsage(client.id, req.originalUrl);

  next();
}

module.exports = apiClientAuth;