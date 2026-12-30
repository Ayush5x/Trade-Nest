import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", publicRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || (err.name === "ValidationError" || err.name === "CastError" ? 400 : err.code === 11000 ? 409 : 500);
  if (status >= 500) console.error(err);
  const message = status >= 500
    ? "Server error"
    : status === 409
      ? "A record with this value already exists"
      : err.message || "Invalid request";
  res.status(status).json({ message });
});

try {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
} catch (err) {
  console.error("MongoDB connection failed:", err.message);
  process.exit(1);
}

app.listen(env.port, (err) => {
  if (err) {
    console.error("Server could not start:", err.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${env.port}`);
});
