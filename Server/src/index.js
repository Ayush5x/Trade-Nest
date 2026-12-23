import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { User } from "./models/User.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? "Server error" : "Invalid request" });
});

try {
  await mongoose.connect(env.mongoUri);
  await User.init(); // make sure the unique email index exists before signups
  console.log("MongoDB connected");
} catch (err) {
  console.error("MongoDB setup failed:", err.message);
  process.exit(1);
}

app.listen(env.port, (err) => {
  if (err) {
    console.error("Server could not start:", err.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${env.port}`);
});
