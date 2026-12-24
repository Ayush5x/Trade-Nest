import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { uploadsDir } from "./config/uploads.js";
import { webhook } from "./controllers/paymentController.js";
import { Order } from "./models/Order.js";
import { User } from "./models/User.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));

// Must stay above express.json(): the signature is checked on the raw body
app.post("/api/payments/webhook", express.raw({ type: "application/json" }), webhook);

app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static(uploadsDir));
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? "Server error" : "Invalid request" });
});

try {
  await mongoose.connect(env.mongoUri);
  // Make sure the unique indexes exist before requests arrive
  await Promise.all([User.init(), Order.init()]);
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
