
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "DevOps Health API",
    version: "1.0.0",
    message: "Welcome to our DevOps project!"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    version: "1.1"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    application: "DevOps Health API",
    status: "running",
    environment: process.env.NODE_ENV || "development",
    buildId: process.env.APP_VERSION || "local"
  });
});

module.exports = app;
