const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const bidRoutes = require("./routes/bidRoutes");
const featuredRoutes = require("./routes/featuredRoutes");
const apiClientRoutes = require("./routes/apiClientRoutes");
const publicApiRoutes = require("./routes/publicApiRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Express MVC API is running" });
});

app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);
app.use("/bids", bidRoutes);
app.use("/featured", featuredRoutes);
app.use("/api-clients", apiClientRoutes);
app.use("/public", publicApiRoutes);

module.exports = app;