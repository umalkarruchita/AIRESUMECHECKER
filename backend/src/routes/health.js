const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

router.get("/", (req, res) => {
  const states = [
    "disconnected",
    "connected",
    "connecting",
    "disconnecting",
  ];

  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
    dbState: states[mongoose.connection.readyState],
  });
});

module.exports = router;