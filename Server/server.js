const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
require("dotenv").config();
const connectDB = require("./src/db/db.js");
const profileRoutes = require("./src/routes/profileRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => {
  res.send("Trade-Nest API is running!");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy"
  });
});

app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API working successfully"
  });
});

app.post("/api/test", (req, res) => {
  const { name } = req.body;

  res.status(201).json({
    success: true,
    message: "Data received successfully",
    name: name
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
