
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Routes

// Home Route
app.get("/", (req, res) => {
  res.send("Trade-Nest API is running!");
});

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy"
  });
});

// Test Route
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API working successfully"
  });
});

// POST Route
app.post("/api/test", (req, res) => {
  const { name } = req.body;

  res.status(201).json({
    success: true,
    message: "Data received successfully",
    name: name
  });
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
