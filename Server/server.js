import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import { connectDB } from "./src/db/db.js";
import profileRoutes from "./src/routes/profileRoutes.js";

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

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
    name
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });